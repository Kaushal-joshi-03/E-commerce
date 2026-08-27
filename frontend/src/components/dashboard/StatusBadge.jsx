import React from 'react';
import { ORDER_STATUS_COLORS, SELLER_STATUS_COLORS, USER_STATUS_COLORS } from '../../utils/constants';
import { cn } from '../../utils/cn';

export const StatusBadge = ({ status = 'PENDING', type = 'order' }) => {
  const map =
    type === 'seller'
      ? SELLER_STATUS_COLORS
      : type === 'user'
      ? USER_STATUS_COLORS
      : ORDER_STATUS_COLORS;

  const style = map[status] || { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border tracking-wide uppercase',
        style.bg,
        style.text,
        style.border
      )}
    >
      {status.replace(/_/g, ' ')}
    </span>
  );
};

export default StatusBadge;
