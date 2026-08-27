import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useCartQty } from '../../hooks/useCartQty';
import { formatPrice } from '../../utils/formatPrice';
import { cn } from '../../utils/cn';

export const CartItemRow = ({ item, compact = false }) => {
  const { removeItem } = useCart();
  const { quantity, increment, decrement } = useCartQty(item.id || item.key, item.quantity);

  const product = item.product || {};
  const unitPrice = item.unitPrice || product.price || 0;
  const lineTotal = unitPrice * quantity;

  return (
    <div
      className={cn(
        'flex items-center gap-3.5 py-3.5 border-b border-slate-100 last:border-0 group',
        compact ? 'gap-3' : 'gap-4'
      )}
    >
      {/* Thumbnail */}
      <Link
        to={`/product/${product.slug || product.id}`}
        className={cn(
          'relative rounded-xl overflow-hidden bg-slate-100 border border-slate-100 shrink-0',
          compact ? 'w-16 h-16' : 'w-20 h-20'
        )}
      >
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link
          to={`/product/${product.slug || product.id}`}
          className="text-xs sm:text-sm font-bold text-slate-900 hover:text-indigo-600 truncate block transition-colors"
        >
          {product.name || 'Product'}
        </Link>

        {/* Variant Info */}
        {item.variant && (
          <p className="text-[11px] text-slate-500 mt-0.5 truncate">
            {typeof item.variant === 'object'
              ? Object.entries(item.variant)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(' | ')
              : item.variant}
          </p>
        )}

        <div className="flex items-center justify-between mt-2 gap-2">
          {/* Quantity Stepper */}
          <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50/80 p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={decrement}
              className="p-1 text-slate-500 hover:text-slate-900 hover:bg-white rounded transition-colors cursor-pointer"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-7 text-center text-xs font-bold text-slate-800">
              {quantity}
            </span>
            <button
              type="button"
              onClick={increment}
              className="p-1 text-slate-500 hover:text-slate-900 hover:bg-white rounded transition-colors cursor-pointer"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Line Total */}
          <div className="text-right">
            <span className="text-xs sm:text-sm font-black text-slate-900">
              {formatPrice(lineTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* Remove Button */}
      <button
        type="button"
        onClick={() => removeItem(item.id || item.key)}
        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
        title="Remove item"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};

export default CartItemRow;
