import React from 'react';
import { ArrowDownUp } from 'lucide-react';
import { SORT_OPTIONS } from '../../utils/constants';

export const SortDropdown = ({ value = 'popular', onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Sort by:</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none bg-white border border-slate-200 text-xs font-bold text-slate-800 pl-3 pr-8 py-2 rounded-xl cursor-pointer hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ArrowDownUp className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
      </div>
    </div>
  );
};

export default SortDropdown;
