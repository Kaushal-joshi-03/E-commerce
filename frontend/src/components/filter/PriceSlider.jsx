import React, { useState, useEffect } from 'react';
import { formatPrice } from '../../utils/formatPrice';

export const PriceSlider = ({
  min = 0,
  max = 4000,
  minVal,
  maxVal,
  onChange,
}) => {
  const [localMin, setLocalMin] = useState(minVal !== '' && minVal !== undefined ? minVal : min);
  const [localMax, setLocalMax] = useState(maxVal !== '' && maxVal !== undefined ? maxVal : max);

  useEffect(() => {
    setLocalMin(minVal !== '' && minVal !== undefined ? minVal : min);
  }, [minVal, min]);

  useEffect(() => {
    setLocalMax(maxVal !== '' && maxVal !== undefined ? maxVal : max);
  }, [maxVal, max]);

  const handleApply = () => {
    onChange({ minPrice: localMin, maxPrice: localMax });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-slate-700">
        <span>Range</span>
        <span className="text-indigo-600">
          {formatPrice(localMin)} – {formatPrice(localMax)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] font-semibold text-slate-400 block mb-1">Min ($)</label>
          <input
            type="number"
            min={min}
            max={localMax}
            value={localMin}
            onChange={(e) => setLocalMin(Number(e.target.value))}
            className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 focus:border-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="text-[10px] font-semibold text-slate-400 block mb-1">Max ($)</label>
          <input
            type="number"
            min={localMin}
            max={max}
            value={localMax}
            onChange={(e) => setLocalMax(Number(e.target.value))}
            className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 focus:border-indigo-500 outline-none"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleApply}
        className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition-colors cursor-pointer"
      >
        Apply Price
      </button>
    </div>
  );
};

export default PriceSlider;
