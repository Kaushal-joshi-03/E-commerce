import React from 'react';
import { SlidersHorizontal, RotateCcw, Check, Star } from 'lucide-react';
import { PriceSlider } from './PriceSlider';
import { CategoryCheckboxList } from './CategoryCheckboxList';
import { BrandSelect } from './BrandSelect';
import { cn } from '../../utils/cn';

export const FilterSidebar = ({
  filters,
  categories = [],
  brands = [],
  onUpdateFilter,
  onToggleArrayFilter,
  onResetFilters,
  className,
}) => {
  return (
    <div className={cn('bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
          <h3 className="text-sm font-bold text-slate-900">Filters</h3>
        </div>
        <button
          type="button"
          onClick={onResetFilters}
          className="text-xs font-bold text-slate-400 hover:text-rose-600 transition-colors flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Categories */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
          Categories
        </h4>
        <CategoryCheckboxList
          categories={categories}
          selectedCategories={filters.category}
          onToggleCategory={(catSlug) => onToggleArrayFilter('category', catSlug)}
        />
      </div>

      {/* Price Filter */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
          Price Range
        </h4>
        <PriceSlider
          min={0}
          max={4000}
          minVal={filters.minPrice}
          maxVal={filters.maxPrice}
          onChange={({ minPrice, maxPrice }) => {
            onUpdateFilter('minPrice', minPrice);
            onUpdateFilter('maxPrice', maxPrice);
          }}
        />
      </div>

      {/* Brands */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
          Featured Brands
        </h4>
        <BrandSelect
          brands={brands}
          selectedBrands={filters.brand}
          onToggleBrand={(bSlug) => onToggleArrayFilter('brand', bSlug)}
        />
      </div>

      {/* Rating Filter */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
          Customer Rating
        </h4>
        <div className="space-y-1.5">
          {[4, 3, 2].map((minRating) => {
            const isSelected = Number(filters.rating) === minRating;
            return (
              <label
                key={minRating}
                onClick={() => onUpdateFilter('rating', isSelected ? '' : minRating)}
                className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-700 transition-colors select-none"
              >
                <div
                  className={cn(
                    'w-4 h-4 rounded-md border flex items-center justify-center transition-all',
                    isSelected
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'border-slate-300 bg-white'
                  )}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-slate-800 font-bold">{minRating} Stars & Up</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* In Stock Toggle */}
      <div className="pt-4 border-t border-slate-100">
        <label
          onClick={() => onUpdateFilter('inStock', !filters.inStock)}
          className="flex items-center justify-between py-1 cursor-pointer select-none"
        >
          <span className="text-xs font-bold text-slate-800">In Stock Items Only</span>
          <div
            className={cn(
              'w-10 h-5.5 rounded-full transition-colors relative p-0.5',
              filters.inStock ? 'bg-indigo-600' : 'bg-slate-200'
            )}
          >
            <div
              className={cn(
                'w-4.5 h-4.5 rounded-full bg-white transition-transform shadow-xs',
                filters.inStock ? 'translate-x-4.5' : 'translate-x-0'
              )}
            />
          </div>
        </label>
      </div>
    </div>
  );
};

export default FilterSidebar;
