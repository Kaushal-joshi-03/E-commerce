import React, { useState } from 'react';
import { Search, Check } from 'lucide-react';
import { cn } from '../../utils/cn';

export const BrandSelect = ({
  brands = [],
  selectedBrands = [],
  onToggleBrand,
}) => {
  const [search, setSearch] = useState('');

  const filteredBrands = brands.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-2">
      {brands.length > 5 && (
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search brands..."
            className="w-full bg-slate-50 text-[11px] font-medium pl-7 pr-2 py-1.5 rounded-lg border border-slate-200 focus:border-indigo-500 outline-none"
          />
          <Search className="w-3 h-3 text-slate-400 absolute left-2.5 top-2.5" />
        </div>
      )}

      <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
        {filteredBrands.map((brand) => {
          const isChecked = selectedBrands.map((b) => b.toLowerCase()).includes(brand.slug.toLowerCase());
          return (
            <label
              key={brand.slug || brand.id}
              onClick={() => onToggleBrand(brand.slug)}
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
                <span className={cn(isChecked && 'text-indigo-600 font-bold')}>{brand.name}</span>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default BrandSelect;
