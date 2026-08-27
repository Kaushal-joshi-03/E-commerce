import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';
import { Drawer } from '../ui/Drawer';
import { CartItemRow } from './CartItemRow';
import { Button } from '../ui/Button';

export const CartDrawer = () => {
  const { isCartOpen, closeCart, items, totalItems, subtotal } = useCart();

  return (
    <Drawer
      isOpen={isCartOpen}
      onClose={closeCart}
      title="Shopping Cart"
      subtitle={`${totalItems} ${totalItems === 1 ? 'item' : 'items'} in your cart`}
      size="md"
      footer={
        items.length > 0 ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm font-bold text-slate-900">
              <span>Subtotal</span>
              <span className="text-lg font-black">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Shipping & taxes calculated at checkout. Free shipping on orders over $100.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link to="/cart" onClick={closeCart}>
                <Button variant="outline" size="md" fullWidth>
                  View Full Cart
                </Button>
              </Link>
              <Link to="/checkout" onClick={closeCart}>
                <Button variant="primary" size="md" fullWidth rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Checkout
                </Button>
              </Link>
            </div>
          </div>
        ) : null
      }
    >
      {items.length > 0 ? (
        <div className="divide-y divide-slate-100">
          {items.map((item) => (
            <CartItemRow key={item.id || item.key} item={item} compact />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center px-4">
          <div className="w-16 h-16 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4 shadow-sm">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h4 className="text-base font-bold text-slate-900 mb-1">Your cart is currently empty</h4>
          <p className="text-xs text-slate-500 max-w-xs mb-6">
            Discover cutting-edge audio, computing, luxury wearables, and footwear in our catalog.
          </p>
          <Button variant="primary" size="md" onClick={closeCart}>
            Explore Products
          </Button>
        </div>
      )}
    </Drawer>
  );
};

export default CartDrawer;
