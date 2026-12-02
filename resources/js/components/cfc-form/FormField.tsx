import React from 'react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface FormFieldProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'date';
  placeholder?: string;
  tooltip?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  min?: string | number;
  step?: string | number;
  register?: any;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  type = 'text',
  placeholder,
  tooltip,
  error,
  required,
  disabled,
  min,
  step,
  register,
  className,
}) => {
  return (
    <div className={cn('space-y-2', className)}>
      <Label 
        htmlFor={id} 
        className="flex items-center gap-1.5 text-sm font-medium text-foreground"
      >
        {label}
        {required && <span className="text-destructive">*</span>}
        {tooltip && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs max-w-[200px]">{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        )}
      </Label>
      <Input
        type={type}
        id={id}
        placeholder={placeholder}
        disabled={disabled}
        min={min}
        step={step}
        {...register}
        className={cn(
          'h-11 transition-all duration-200',
          'focus:ring-2 focus:ring-primary/20 focus:border-primary',
          error && 'border-destructive focus:ring-destructive/20 focus:border-destructive'
        )}
      />
      {error && (
        <p className="text-destructive text-xs font-medium animate-slide-in">{error}</p>
      )}
    </div>
  );
};

export default FormField;
