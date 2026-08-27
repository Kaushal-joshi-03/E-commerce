import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../utils/cn';

export const MetricCard = ({
  title,
  value,
  change,
  isPositive = true,
  icon,
  subtitle = 'vs. last month',
  className,
}) => {
  return (
    <div
      className={cn(
        'relative bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between overflow-hidden',
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          {title}
        </span>
        {icon && (
          <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 shadow-2xs">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3">
        <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {value}
        </div>

        {change !== undefined && (
          <div className="flex items-center gap-1.5 mt-2">
            <span
              className={cn(
                'inline-flex items-center text-xs font-bold px-1.5 py-0.5 rounded-md',
                isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              )}
            >
              {isPositive ? (
                <TrendingUp className="w-3 h-3 mr-1" />
              ) : (
                <TrendingDown className="w-3 h-3 mr-1" />
              )}
              {isPositive ? '+' : ''}
              {change}%
            </span>
            <span className="text-[11px] text-slate-400 font-medium">{subtitle}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
