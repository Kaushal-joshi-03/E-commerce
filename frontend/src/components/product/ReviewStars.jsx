import React from 'react';
import { Star, StarHalf } from 'lucide-react';
import { cn } from '../../utils/cn';

export const ReviewStars = ({
  rating = 0,
  reviewCount,
  size = 'sm',
  showCount = true,
  className,
}) => {
  const numericRating = Number(rating) || 0;
  const fullStars = Math.floor(numericRating);
  const hasHalfStar = numericRating - fullStars >= 0.3 && numericRating - fullStars <= 0.7;

  const starSizes = {
    xs: 'w-3 h-3',
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex items-center text-amber-400">
        {[...Array(5)].map((_, i) => {
          if (i < fullStars) {
            return <Star key={i} className={cn('fill-amber-400 text-amber-400', starSizes[size])} />;
          }
          if (i === fullStars && hasHalfStar) {
            return <StarHalf key={i} className={cn('fill-amber-400 text-amber-400', starSizes[size])} />;
          }
          return <Star key={i} className={cn('text-slate-200 fill-slate-100', starSizes[size])} />;
        })}
      </div>

      {showCount && (
        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
          <strong className="text-slate-800 font-bold">{numericRating.toFixed(1)}</strong>
          {reviewCount !== undefined && <span>({reviewCount})</span>}
        </span>
      )}
    </div>
  );
};

export default ReviewStars;
