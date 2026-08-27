import React from 'react';
import { PackageOpen, Sparkles } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from '../ui/Skeleton';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

export const ProductGrid = ({
  products = [],
  isLoading = false,
  skeletonCount = 8,
  emptyTitle = 'No products found',
  emptyDescription = 'Try adjusting your filters or search keywords to find what you are looking for.',
  onResetFilters,
  columns = 'default',
  className,
}) => {
  const columnClasses = {
    default: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    compact: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
    wide: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  };

  if (isLoading) {
    return (
      <div className={cn('grid gap-4 sm:gap-6', columnClasses[columns], className)}>
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="w-full bg-white rounded-3xl border border-slate-200/80 p-12 text-center shadow-xs my-6">
        <div className="max-w-md mx-auto flex flex-col items-center">
          <div className="w-16 h-16 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4 shadow-sm">
            <PackageOpen className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">{emptyTitle}</h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
            {emptyDescription}
          </p>
          {onResetFilters && (
            <Button variant="outline" size="sm" onClick={onResetFilters}>
              Reset Active Filters
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('grid gap-4 sm:gap-6', columnClasses[columns], className)}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
