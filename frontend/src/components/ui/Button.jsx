import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const variants = {
  primary:
    'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow active:scale-[0.98] border border-transparent focus-visible:ring-indigo-500',
  secondary:
    'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200/80 active:scale-[0.98] focus-visible:ring-slate-400',
  outline:
    'bg-transparent hover:bg-slate-50 text-slate-700 border border-slate-300 hover:border-slate-400 active:scale-[0.98] focus-visible:ring-slate-400',
  ghost:
    'bg-transparent hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent active:scale-[0.98] focus-visible:ring-slate-400',
  danger:
    'bg-rose-600 hover:bg-rose-700 text-white shadow-sm active:scale-[0.98] border border-transparent focus-visible:ring-rose-500',
  success:
    'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm active:scale-[0.98] border border-transparent focus-visible:ring-emerald-500',
  dark:
    'bg-slate-900 hover:bg-slate-800 text-white shadow-sm active:scale-[0.98] border border-slate-800 focus-visible:ring-slate-700',
};

const sizes = {
  xs: 'h-7 px-2.5 text-xs font-medium rounded-md gap-1.5',
  sm: 'h-8.5 px-3.5 text-xs font-medium rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm font-semibold rounded-xl gap-2',
  lg: 'h-12 px-5 text-base font-semibold rounded-xl gap-2.5',
  xl: 'h-14 px-6 text-lg font-bold rounded-2xl gap-3',
};

export const Button = React.forwardRef(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      type = 'button',
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center font-sans transition-all duration-150 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none disabled:active:scale-100',
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin text-current shrink-0" />}
        {!isLoading && leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span className="truncate">{children}</span>
        {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
