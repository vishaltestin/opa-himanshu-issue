import { cn } from '@/lib/utils';
import React, { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  containerClassName?: string;
  labelClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({
    label,
    error,
    containerClassName = '',
    labelClassName = '',
    className = '',
    id,
    ...props
  }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className={cn("w-full mb-4", containerClassName)}>
        <div className="w-full h-12 md:h-16 relative flex">
          <input
            ref={ref}
            id={inputId}
            className={cn("peer w-full outline-none px-4 text-base bg-white border rounded-md", className,
              error ? 'border-red-500' : 'focus:border-[var(--wwf-primary)] border-gray-400 focus:shadow-md'
            )}
            {...props}
          />
          <label
            htmlFor={inputId}
            className={cn("absolute top-1/2 translate-y-[-50%] bg-white left-4 px-2 peer-focus:top-0 peer-focus:left-3 font-light text-sm text-muted-foreground peer-focus:text-sm peer-focus:text-[var(--wwf-secondry)] peer-valid:-top-0 peer-valid:left-3 peer-valid:text-sm peer-valid:text-[var(--wwf-secondry)] duration-150", labelClassName,
              error ? 'text-red-500' : ''
            )}
          >
            {label}
          </label>
        </div>
        {error && (
          <p className="text-red-500 text-xs sm:text-sm mt-1 ml-2">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;