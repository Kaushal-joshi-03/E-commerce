import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../utils/cn';

export const CategoryCheckboxList = ({
  categories = [],
  selectedCategories = [],
  onToggleCategory,
}) => {
  return (
    <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
      {categories.map((cat) => {
        const isChecked = selectedCategories.includes(cat.slug);
        return (
          <label
            key={cat.slug || cat.id}
            onClick={() => onToggleCategory(cat.slug)}
            className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-700 transition-colors group select-none"
          >
            <div className="flex items-center gap-2.5">
              <div
                className={cn(
                  'w-4 h-4 rounded-md border flex items-center justify-center transition-all',
                  isChecked
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'border-slate-300 bg-white group-hover:border-slate-400'
                )}
              >
                {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className={cn(isChecked && 'text-indigo-600 font-bold')}>{cat.name}</span>
            </div>
            {cat.productCount !== undefined && (
              <span className="text-[10px] text-slate-400 font-medium">({cat.productCount})</span>
            )}
          </label>
        );
      })}
    </div>
  );
};

export default CategoryCheckboxList;
