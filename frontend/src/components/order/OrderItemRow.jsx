import React from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, MessageSquarePlus } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import { Badge } from '../ui/Badge';
import { ORDER_STATUS_COLORS } from '../../utils/constants';
import { Button } from '../ui/Button';

export const OrderItemRow = ({
  item,
  orderStatus,
  onInitiateReturn,
  onWriteReview,
}) => {
  const isDelivered = orderStatus === 'DELIVERED';

  return (
    <div className="flex items-center gap-4 py-4 border-b border-slate-100 last:border-0">
      <img
        src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'}
        alt={item.name}
        className="w-16 h-16 rounded-xl object-cover border border-slate-100 shrink-0"
      />

      <div className="flex-1 min-w-0">
        <Link
          to={`/product/${item.slug || item.productId}`}
          className="text-xs sm:text-sm font-bold text-slate-900 hover:text-indigo-600 truncate block transition-colors"
        >
          {item.name}
        </Link>
        {item.variant && <p className="text-[11px] text-slate-500 mt-0.5">{item.variant}</p>}
        <div className="flex items-center gap-3 mt-1 text-xs text-slate-600 font-semibold">
          <span>Qty: {item.quantity}</span>
          <span>•</span>
          <span>{formatPrice(item.unitPrice)} each</span>
        </div>
      </div>

      <div className="text-right shrink-0">
        <span className="text-sm font-black text-slate-900 block">
          {formatPrice(item.unitPrice * item.quantity)}
        </span>

        {/* Action buttons if delivered */}
        {isDelivered && (
          <div className="flex items-center gap-2 mt-2">
            {onInitiateReturn && (
              <button
                type="button"
                onClick={() => onInitiateReturn(item)}
                className="text-[11px] font-bold text-slate-600 hover:text-indigo-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Return Item
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderItemRow;
