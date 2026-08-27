import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../utils/cn';

export const VariantSelector = ({
  variants = {},
  selectedVariants = {},
  onSelectVariant,
  className,
}) => {
  if (!variants || Object.keys(variants).length === 0) return null;

  return (
    <div className={cn('space-y-4', className)}>
      {/* Colors Variant */}
      {variants.colors && variants.colors.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Color: <strong className="text-slate-900 font-bold ml-1">{selectedVariants.color || variants.colors[0].name}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            {variants.colors.map((c) => {
              const isSelected = (selectedVariants.color || variants.colors[0].name) === c.name;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => onSelectVariant('color', c.name, c)}
                  className={cn(
                    'group relative w-8 h-8 rounded-full flex items-center justify-center transition-all p-0.5 cursor-pointer',
                    isSelected
                      ? 'ring-2 ring-indigo-600 ring-offset-2 scale-105'
                      : 'hover:scale-105 ring-1 ring-slate-300'
                  )}
                  title={c.name}
                >
                  <span
                    className="w-full h-full rounded-full border border-black/10 flex items-center justify-center"
                    style={{ backgroundColor: c.value }}
                  >
                    {isSelected && (
                      <Check
                        className={cn(
                          'w-3.5 h-3.5 stroke-[3]',
                          c.value === '#E2E8F0' || c.value === '#F1F5F9' || c.value === '#E5E5EA'
                            ? 'text-slate-900'
                            : 'text-white'
                        )}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sizes Variant */}
      {variants.sizes && variants.sizes.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Size: <strong className="text-slate-900 font-bold ml-1">{selectedVariants.size || variants.sizes[0].name}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {variants.sizes.map((s) => {
              const isSelected = (selectedVariants.size || variants.sizes[0].name) === s.name;
              const inStock = s.inStock !== false;
              return (
                <button
                  key={s.name}
                  type="button"
                  disabled={!inStock}
                  onClick={() => inStock && onSelectVariant('size', s.name, s)}
                  className={cn(
                    'px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer select-none',
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : inStock
                      ? 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                      : 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed line-through'
                  )}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Storage / Editions / Custom Options */}
      {['storage', 'editions', 'switches', 'options', 'bands'].map((key) => {
        const list = variants[key];
        if (!list || list.length === 0) return null;
        const activeVal = selectedVariants[key] || list[0].name;

        return (
          <div key={key}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {key}: <strong className="text-slate-900 font-bold ml-1">{activeVal}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {list.map((item) => {
                const isSelected = activeVal === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => onSelectVariant(key, item.name, item)}
                    className={cn(
                      'px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer select-none flex items-center gap-1.5',
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                    )}
                  >
                    <span>{item.name}</span>
                    {item.priceOffset > 0 && (
                      <span className={cn('text-[11px] opacity-80', isSelected ? 'text-indigo-100' : 'text-slate-500')}>
                        (+${item.priceOffset})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default VariantSelector;
