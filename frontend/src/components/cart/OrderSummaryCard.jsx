import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';
import { CouponInput } from './CouponInput';
import { Button } from '../ui/Button';

export const OrderSummaryCard = ({ showCheckoutBtn = true, checkoutLink = '/checkout' }) => {
  const { totalItems, subtotal, discountAmount, tax, shippingFee, grandTotal } = useCart();

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-5">
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-3 border-b border-slate-100">
        Order Summary ({totalItems} {totalItems === 1 ? 'item' : 'items'})
      </h3>

      {/* Coupon section */}
      <CouponInput />

      {/* Financial Line Items */}
      <div className="space-y-3 pt-2 text-xs font-semibold text-slate-600 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <span>Items Subtotal</span>
          <span className="font-bold text-slate-900">{formatPrice(subtotal)}</span>
        </div>

        {discountAmount > 0 && (
          <div className="flex items-center justify-between text-emerald-600 font-bold">
            <span>Coupon Savings</span>
            <span>-{formatPrice(discountAmount)}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span>Estimated Shipping</span>
            {shippingFee === 0 && (
              <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                Free
              </span>
            )}
          </div>
          <span className="font-bold text-slate-900">
            {shippingFee === 0 ? '$0.00' : formatPrice(shippingFee)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span>Estimated Sales Tax (8%)</span>
          <span className="font-bold text-slate-900">{formatPrice(tax)}</span>
        </div>

        {/* Free Shipping Progress Indicator */}
        {subtotal < 100 && subtotal > 0 && (
          <div className="p-2.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-[11px] text-indigo-900">
            <div className="flex items-center gap-1.5 font-bold mb-1">
              <Truck className="w-3.5 h-3.5 text-indigo-600" />
              <span>Add {formatPrice(100 - subtotal)} more for Free Shipping!</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-indigo-200/80 overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / 100) * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Grand Total */}
      <div className="pt-4 border-t border-slate-200 flex items-baseline justify-between">
        <div>
          <span className="text-sm font-bold text-slate-900 block">Total Due</span>
          <span className="text-[10px] text-slate-400 font-medium">Includes applicable taxes</span>
        </div>
        <span className="text-2xl font-black text-slate-900 tracking-tight">
          {formatPrice(grandTotal)}
        </span>
      </div>

      {/* Checkout Button */}
      {showCheckoutBtn && (
        <Link to={checkoutLink} className="block pt-2">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            disabled={totalItems === 0}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Proceed to Secure Checkout
          </Button>
        </Link>
      )}

      {/* Security seal */}
      <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-slate-400 font-semibold">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>256-Bit SSL Encrypted Checkout</span>
      </div>
    </div>
  );
};

export default OrderSummaryCard;
