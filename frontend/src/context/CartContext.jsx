import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import cartApi from '../api/cart.api';

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem('aurora_cart_items');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const stored = localStorage.getItem('aurora_wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const stored = localStorage.getItem('aurora_applied_coupon');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Sync with server / storage on mount
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const serverItems = await cartApi.getCart();
        if (serverItems && Array.isArray(serverItems)) {
          setItems(serverItems);
        }
      } catch (err) {
        console.warn('Using local cart state', err);
      }
    };
    fetchCart();
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('aurora_cart_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('aurora_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('aurora_applied_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('aurora_applied_coupon');
    }
  }, [appliedCoupon]);

  // Optimistic Add to Cart
  const addItem = useCallback(async (product, quantity = 1, variant = null) => {
    const itemKey = `${product.id}-${JSON.stringify(variant || {})}`;
    
    // Optimistic UI Update
    setItems((prev) => {
      const existingIdx = prev.findIndex((i) => (i.key || `${i.productId}-${JSON.stringify(i.variant || {})}`) === itemKey);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            id: 'cart-item-' + Date.now(),
            key: itemKey,
            productId: product.id,
            product,
            quantity,
            variant,
            unitPrice: product.price,
          },
        ];
      }
    });

    setIsCartOpen(true);

    try {
      await cartApi.addToCart({ productId: product.id, quantity, variant, product });
    } catch (err) {
      console.error('Failed to sync add to cart with backend', err);
    }
  }, []);

  // Optimistic Update Quantity
  const updateQuantity = useCallback(async (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
      return;
    }

    setItems((prev) =>
      prev.map((i) => (i.id === itemId || i.key === itemId ? { ...i, quantity: newQuantity } : i))
    );

    try {
      await cartApi.updateCartItem(itemId, newQuantity);
    } catch (err) {
      console.error('Failed to sync quantity update', err);
    }
  }, []);

  // Optimistic Remove Item
  const removeItem = useCallback(async (itemId) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId && i.key !== itemId));
    try {
      await cartApi.removeCartItem(itemId);
    } catch (err) {
      console.error('Failed to sync item removal', err);
    }
  }, []);

  // Clear Cart
  const clearCart = useCallback(async () => {
    setItems([]);
    setAppliedCoupon(null);
    try {
      await cartApi.clearCart();
    } catch (err) {
      console.error('Failed to clear cart on server', err);
    }
  }, []);

  // Apply Coupon
  const applyCoupon = useCallback(async (code) => {
    setIsSyncing(true);
    try {
      const res = await cartApi.applyCoupon(code);
      setAppliedCoupon(res.coupon);
      return { success: true, coupon: res.coupon };
    } catch (err) {
      throw err;
    } finally {
      setIsSyncing(false);
    }
  }, []);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
  }, []);

  // Wishlist Actions
  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  }, []);

  const isInWishlist = useCallback(
    (productId) => wishlist.some((p) => p.id === productId),
    [wishlist]
  );

  // Financial Calculations
  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce((sum, item) => {
        const price = Number(item.unitPrice || item.product?.price || 0);
        return sum + price * item.quantity;
      }, 0),
    [items]
  );

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || subtotal < (appliedCoupon.minSpend || 0)) return 0;
    if (appliedCoupon.discountPercent) {
      return (subtotal * appliedCoupon.discountPercent) / 100;
    }
    if (appliedCoupon.discountAmount) {
      return Math.min(appliedCoupon.discountAmount, subtotal);
    }
    return 0;
  }, [appliedCoupon, subtotal]);

  const tax = useMemo(() => {
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    return taxableAmount * 0.08; // 8% estimated sales tax
  }, [subtotal, discountAmount]);

  const shippingFee = useMemo(() => {
    if (subtotal === 0 || subtotal >= 100) return 0; // Free shipping above $100
    return 9.99;
  }, [subtotal]);

  const grandTotal = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + tax + shippingFee);
  }, [subtotal, discountAmount, tax, shippingFee]);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        discountAmount,
        tax,
        shippingFee,
        grandTotal,
        appliedCoupon,
        isCartOpen,
        isSyncing,
        wishlist,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        applyCoupon,
        removeCoupon,
        toggleWishlist,
        isInWishlist,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        toggleCart: () => setIsCartOpen((prev) => !prev),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
