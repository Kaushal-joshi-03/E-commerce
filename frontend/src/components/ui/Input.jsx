import React from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';

export const Input = React.forwardRef(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      onClear,
      className,
      containerClassName,
      disabled,
      required,
      id,
      value,
      type = 'text',
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className={cn('w-full flex flex-col gap-1.5', containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-semibold text-slate-700 tracking-wide flex items-center gap-1"
          >
            {label}
            {required && <span className="text-rose-500">*</span>}
          </label>
        )}

        <div
          className={cn(
            'relative flex items-center w-full rounded-xl bg-white border border-slate-200 shadow-xs transition-all duration-150',
            'focus-within:border-indigo-500 focus-within:ring-3 focus-within:ring-indigo-500/15',
            error && 'border-rose-300 focus-within:border-rose-500 focus-within:ring-rose-500/15',
            disabled && 'bg-slate-50 border-slate-200 cursor-not-allowed opacity-75'
          )}
        >
          {leftIcon && (
            <div className="pl-3.5 pr-1 text-slate-400 flex items-center pointer-events-none shrink-0">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            value={value}
            className={cn(
              'w-full bg-transparent px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none rounded-xl disabled:cursor-not-allowed',
              leftIcon && 'pl-1.5',
              (rightIcon || onClear) && 'pr-1.5',
              className
            )}
            {...props}
          />

          {onClear && value && !disabled && (
            <button
              type="button"
              onClick={onClear}
              className="p-1.5 mr-1.5 text-slate-400 hover:text-slate-600 rounded-md transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {rightIcon && !onClear && (
            <div className="pr-3.5 pl-1 text-slate-400 flex items-center pointer-events-none shrink-0">
              {rightIcon}
            </div>
          )}
        </div>

        {error && <p className="text-xs font-medium text-rose-600 flex items-center gap-1">{error}</p>}
        {!error && helperText && <p className="text-xs text-slate-500">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
