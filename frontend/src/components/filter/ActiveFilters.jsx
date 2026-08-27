import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';

export const ActiveFilters = ({
  filters,
  onRemoveFilter,
  onResetAll,
}) => {
  const chips = [];

  if (filters.search) {
    chips.push({
      key: 'search',
      label: `Keyword: "${filters.search}"`,
      onRemove: () => onRemoveFilter('search', ''),
    });
  }

  filters.category.forEach((cat) => {
    chips.push({
      key: `cat-${cat}`,
      label: `Category: ${cat}`,
      onRemove: () => onRemoveFilter('category', cat),
    });
  });

  filters.brand.forEach((brand) => {
    chips.push({
      key: `brand-${brand}`,
      label: `Brand: ${brand}`,
      onRemove: () => onRemoveFilter('brand', brand),
    });
  });

  if (filters.minPrice || filters.maxPrice) {
    chips.push({
      key: 'price',
      label: `Price: ${filters.minPrice ? formatPrice(filters.minPrice) : '$0'} - ${
        filters.maxPrice ? formatPrice(filters.maxPrice) : 'Max'
      }`,
      onRemove: () => {
        onRemoveFilter('minPrice', '');
        onRemoveFilter('maxPrice', '');
      },
    });
  }

  if (filters.rating) {
    chips.push({
      key: 'rating',
      label: `Rating: ${filters.rating}+ Stars`,
      onRemove: () => onRemoveFilter('rating', ''),
    });
  }

  if (filters.inStock) {
    chips.push({
      key: 'inStock',
      label: 'In Stock Only',
      onRemove: () => onRemoveFilter('inStock', false),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex items-center gap-2 flex-wrap mb-4 pt-1">
      <span className="text-xs font-bold text-slate-400 mr-1">Active:</span>

      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 animate-in fade-in zoom-in-95"
        >
          <span>{chip.label}</span>
          <button
            type="button"
            onClick={chip.onRemove}
            className="text-indigo-400 hover:text-indigo-900 p-0.5 rounded transition-colors cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={onResetAll}
        className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline inline-flex items-center gap-1 ml-2 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" /> Clear All
      </button>
    </div>
  );
};

export default ActiveFilters;
