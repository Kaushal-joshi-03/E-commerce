import React, { useState } from 'react';
import { Tag, Check, X, Loader2 } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { toast } from '../ui/Toast';

export const CouponInput = () => {
  const { appliedCoupon, applyCoupon, removeCoupon, isSyncing } = useCart();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    setError('');

    try {
      await applyCoupon(code.trim());
      toast.success(`Coupon code ${code.toUpperCase()} applied!`);
      setCode('');
    } catch (err) {
      setError(err.message || 'Invalid coupon code');
      toast.error(err.message || 'Invalid coupon code');
    }
  };

  return (
    <div className="space-y-2">
      {appliedCoupon ? (
        <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 animate-in fade-in">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider">{appliedCoupon.code}</p>
              <p className="text-[11px] text-emerald-600">{appliedCoupon.description}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={removeCoupon}
            className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-emerald-100/50 transition-colors cursor-pointer"
            title="Remove coupon"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter promo coupon code..."
                className="w-full bg-slate-50 uppercase placeholder:normal-case text-xs font-bold px-3 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:bg-white outline-none"
              />
              <Tag className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3 pointer-events-none" />
            </div>
            <button
              type="submit"
              disabled={isSyncing || !code.trim()}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shrink-0"
            >
              {isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Apply'}
            </button>
          </div>
          {error && <p className="text-[11px] font-semibold text-rose-600">{error}</p>}
        </form>
      )}

      {/* Suggested Promos */}
      {!appliedCoupon && (
        <div className="flex items-center gap-1.5 flex-wrap pt-1">
          <span className="text-[10px] text-slate-400 font-semibold">Available:</span>
          {['AURORA20', 'WELCOME10', 'TECH50'].map((promo) => (
            <button
              key={promo}
              type="button"
              onClick={() => setCode(promo)}
              className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded-md border border-indigo-100 transition-colors cursor-pointer"
            >
              {promo}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CouponInput;
