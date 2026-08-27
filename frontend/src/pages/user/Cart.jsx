import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { Container } from '../../components/layout/Container';
import { CartItemRow } from '../../components/cart/CartItemRow';
import { OrderSummaryCard } from '../../components/cart/OrderSummaryCard';
import { Button } from '../../components/ui/Button';

export const Cart = () => {
  const { items, totalItems, clearCart } = useCart();

  return (
    <div className="py-8 sm:py-12">
      <Container>
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Shopping Cart
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              You have {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-bold text-slate-400 hover:text-rose-600 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear Cart
            </button>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
            {/* Items List */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs divide-y divide-slate-100">
              {items.map((item) => (
                <CartItemRow key={item.id || item.key} item={item} />
              ))}

              <div className="pt-6">
                <Link
                  to="/products"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Continue Shopping
                </Link>
              </div>
            </div>

            {/* Summary Column */}
            <div className="lg:col-span-4 sticky top-24">
              <OrderSummaryCard />
            </div>
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-3xl border border-slate-200/80 my-8">
            <div className="w-16 h-16 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mx-auto mb-4 shadow-sm">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Your cart is currently empty</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6 max-w-sm mx-auto">
              Check out our catalog to find flagship electronics, luxury wearables, and audio gear.
            </p>
            <Link to="/products">
              <Button variant="primary" size="md">
                Start Exploring
              </Button>
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Cart;
