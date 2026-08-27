import React from 'react';
import { formatPrice, calculateDiscount } from '../../utils/formatPrice';
import { cn } from '../../utils/cn';

export const PriceDisplay = ({
  price,
  originalPrice,
  currency = 'USD',
  size = 'md',
  className,
}) => {
  const discount = calculateDiscount(originalPrice, price);

  const sizeStyles = {
    sm: {
      price: 'text-sm font-bold text-slate-900',
      orig: 'text-xs text-slate-400 line-through',
      badge: 'text-[10px] px-1.5 py-0.2',
    },
    md: {
      price: 'text-base font-extrabold text-slate-900',
      orig: 'text-xs text-slate-400 line-through',
      badge: 'text-xs px-2 py-0.5',
    },
    lg: {
      price: 'text-2xl font-black text-slate-900',
      orig: 'text-sm text-slate-400 line-through',
      badge: 'text-xs px-2.5 py-1',
    },
    xl: {
      price: 'text-3xl sm:text-4xl font-black text-slate-900 tracking-tight',
      orig: 'text-base sm:text-lg text-slate-400 line-through',
      badge: 'text-xs sm:text-sm px-3 py-1',
    },
  };

  const current = sizeStyles[size] || sizeStyles.md;

  return (
    <div className={cn('flex items-baseline gap-2 flex-wrap', className)}>
      <span className={current.price}>{formatPrice(price, currency)}</span>

      {originalPrice && Number(originalPrice) > Number(price) && (
        <span className={current.orig}>
          {formatPrice(originalPrice, currency)}
        </span>
      )}

      {discount > 0 && (
        <span
          className={cn(
            'rounded-full font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 uppercase tracking-wider',
            current.badge
          )}
        >
          Save {discount}%
        </span>
      )}
    </div>
  );
};

export default PriceDisplay;
