import React, { useState } from 'react';
import { formatPrice } from '../../utils/formatPrice';
import { cn } from '../../utils/cn';

export const RevenueChart = ({ data = [], title = 'Sales Performance Velocity' }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!data || data.length === 0) return null;

  const maxVal = Math.max(...data.map((d) => d.revenue || 1));

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-400 mt-0.5">Real-time revenue generation breakdown</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="flex items-center gap-1.5 text-indigo-600">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" /> Revenue ($)
          </span>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 flex items-end justify-between gap-2 sm:gap-4 pt-8 pb-2">
        {data.map((item, idx) => {
          const heightPercent = Math.max(12, (item.revenue / maxVal) * 100);
          const isHovered = hoveredIdx === idx;

          return (
            <div
              key={item.month || item.day || idx}
              className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Tooltip */}
              {isHovered && (
                <div className="absolute -top-10 z-20 bg-slate-900 text-white text-[11px] font-bold px-2.5 py-1 rounded-xl shadow-xl whitespace-nowrap animate-in fade-in zoom-in-95 pointer-events-none">
                  {formatPrice(item.revenue)} {item.orders ? `(${item.orders} orders)` : ''}
                </div>
              )}

              {/* Bar */}
              <div className="w-full max-w-[48px] bg-slate-100 rounded-2xl h-full flex items-end p-1">
                <div
                  className={cn(
                    'w-full rounded-xl transition-all duration-500',
                    isHovered
                      ? 'bg-indigo-600 shadow-md shadow-indigo-500/30'
                      : 'bg-gradient-to-t from-indigo-600 to-violet-500 opacity-85 group-hover:opacity-100'
                  )}
                  style={{ height: `${heightPercent}%` }}
                />
              </div>

              {/* X Axis Label */}
              <span
                className={cn(
                  'text-[11px] font-bold mt-2.5 truncate',
                  isHovered ? 'text-indigo-600 font-extrabold' : 'text-slate-500'
                )}
              >
                {item.month || item.day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RevenueChart;
