import React from 'react';
import { cn } from '../../utils/cn';

const variants = {
  default: 'bg-slate-100 text-slate-800 border-slate-200',
  primary: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  warning: 'bg-amber-50 text-amber-700 border-amber-200/80',
  danger: 'bg-rose-50 text-rose-700 border-rose-200/80',
  info: 'bg-blue-50 text-blue-700 border-blue-200/80',
  purple: 'bg-purple-50 text-purple-700 border-purple-200/80',
  neutral: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  dark: 'bg-slate-900 text-white border-slate-800',
  outline: 'bg-transparent text-slate-700 border-slate-300',
};

const dotColors = {
  default: 'bg-slate-400',
  primary: 'bg-indigo-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
  info: 'bg-blue-500',
  purple: 'bg-purple-500',
  neutral: 'bg-zinc-400',
  dark: 'bg-emerald-400',
  outline: 'bg-slate-400',
};

const sizes = {
  sm: 'px-2 py-0.5 text-[11px] font-semibold gap-1 rounded-md',
  md: 'px-2.5 py-1 text-xs font-semibold gap-1.5 rounded-lg',
  lg: 'px-3 py-1.5 text-sm font-bold gap-2 rounded-xl',
};

export const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center border tracking-tight shrink-0 select-none font-medium',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0 animate-pulse', dotColors[variant])} />}
      {children}
    </span>
  );
};

export default Badge;
