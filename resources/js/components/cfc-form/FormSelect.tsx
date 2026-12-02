import React from 'react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface FormSelectProps {
  id: string;
  label: string;
  placeholder?: string;
  tooltip?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  className?: string;
}

export const FormSelect: React.FC<FormSelectProps> = ({
  id,
  label,
  placeholder,
  tooltip,
  error,
  required,
  disabled,
  value,
  onValueChange,
  options,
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
      <Select value={value} onValueChange={onValueChange} disabled={disabled}>
        <SelectTrigger 
          className={cn(
            '!h-11 transition-all duration-200 w-full',
            'focus:ring-0 focus:ring-none focus:border-[var(--wwf-primary)]',
            error && 'border-destructive focus:ring-destructive/20 focus:border-destructive'
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem 
              key={option.value} 
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && (
        <p className="text-destructive text-xs font-medium animate-slide-in">{error}</p>
      )}
    </div>
  );
};

export default FormSelect;
