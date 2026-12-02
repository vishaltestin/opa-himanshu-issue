import React from 'react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface FormTextareaProps {
  id: string;
  label: string;
  placeholder?: string;
  error?: string;
  rows?: number;
  register?: any;
  className?: string;
}

export const FormTextarea: React.FC<FormTextareaProps> = ({
  id,
  label,
  placeholder,
  error,
  rows = 3,
  register,
  className,
}) => {
  return (
    <div className={cn('space-y-2', className)}>
      <Label 
        htmlFor={id} 
        className="text-sm font-medium text-foreground"
      >
        {label}
      </Label>
      <Textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        {...register}
        className={cn(
          'resize-none transition-all duration-200',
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

export default FormTextarea;
