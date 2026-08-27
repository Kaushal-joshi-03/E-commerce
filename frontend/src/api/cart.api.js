import api from './axios';
import { COUPON_CODES } from '../utils/constants';

export const cartApi = {
  getCart: async () => {
    try {
      return await api.get('/cart');
    } catch {
      const stored = localStorage.getItem('aurora_cart_items');
      return stored ? JSON.parse(stored) : [];
    }
  },

  addToCart: async ({ productId, quantity, variant, product }) => {
    try {
      return await api.post('/cart/items', { productId, quantity, variant });
    } catch {
      const stored = localStorage.getItem('aurora_cart_items');
      const items = stored ? JSON.parse(stored) : [];
      const itemKey = `${productId}-${JSON.stringify(variant || {})}`;
      
      const existingIdx = items.findIndex(
        (i) => i.productId === productId && JSON.stringify(i.variant) === JSON.stringify(variant)
      );

      if (existingIdx > -1) {
        items[existingIdx].quantity += quantity;
      } else {
        items.push({
          id: 'cart-item-' + Date.now(),
          key: itemKey,
          productId,
          product: product || { id: productId, name: 'Selected Product' },
          quantity,
          variant,
          unitPrice: product?.price || 0,
        });
      }

      localStorage.setItem('aurora_cart_items', JSON.stringify(items));
      return items;
    }
  },

  updateCartItem: async (itemId, quantity) => {
    try {
      return await api.patch(`/cart/items/${itemId}`, { quantity });
    } catch {
      const stored = localStorage.getItem('aurora_cart_items');
      let items = stored ? JSON.parse(stored) : [];
      if (quantity <= 0) {
        items = items.filter((i) => i.id !== itemId && i.key !== itemId);
      } else {
        items = items.map((i) =>
          i.id === itemId || i.key === itemId ? { ...i, quantity } : i
        );
      }
      localStorage.setItem('aurora_cart_items', JSON.stringify(items));
      return items;
    }
  },

  removeCartItem: async (itemId) => {
    try {
      return await api.delete(`/cart/items/${itemId}`);
    } catch {
      const stored = localStorage.getItem('aurora_cart_items');
      let items = stored ? JSON.parse(stored) : [];
      items = items.filter((i) => i.id !== itemId && i.key !== itemId);
      localStorage.setItem('aurora_cart_items', JSON.stringify(items));
      return items;
    }
  },

  clearCart: async () => {
    try {
      return await api.delete('/cart');
    } catch {
      localStorage.removeItem('aurora_cart_items');
      return [];
    }
  },

  applyCoupon: async (couponCode) => {
    try {
      return await api.post('/cart/coupon', { code: couponCode });
    } catch {
      const found = COUPON_CODES[couponCode.toUpperCase()];
      if (found) {
        return { valid: true, coupon: found };
      }
      throw new Error('Invalid or expired coupon code');
    }
  },
};

export default cartApi;
