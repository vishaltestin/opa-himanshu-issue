import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface FormSectionProps {
  title: string;
  description?: string;
  icon: LucideIcon;
  accentColor: 'primary' | 'energy' | 'transport' | 'waste' | 'other';
  children: React.ReactNode;
  className?: string;
}

const accentStyles = {
  primary: 'bg-primary',
  energy: 'bg-blue-500',
  transport: 'bg-violet-500',
  waste: 'bg-orange-500',
  other: 'bg-green-500',
};

const iconBgStyles = {
  primary: 'bg-primary/10 text-primary',
  energy: 'bg-blue-100 text-blue-500',
  transport: 'bg-violet-100 text-violet-500',
  waste: 'bg-orange-100 text-orange-500',
  other: 'bg-green-100 text-green-500',
};

export const FormSection: React.FC<FormSectionProps> = ({
  title,
  description,
  icon: Icon,
  accentColor,
  children,
  className,
}) => {
  return (
    <section className={cn('animate-fade-in', className)}>
      <div className="flex items-center gap-4 mb-6">
        <div className={cn('w-1 h-12 rounded-full hidden sm:block', accentStyles[accentColor])} />
        <div className={cn('p-3 rounded-md sm:rounded-xl', iconBgStyles[accentColor])}>
          <Icon className="size-4 sm:size-5" />
        </div>
        <div>
          <h2 className="text-base sm:text-xl font-semibold text-foreground">{title}</h2>
          {description && (
            <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
          )}
        </div>
      </div>
      <div className="sm:pl-4 sm:border-l-2 sm:border-border sm:ml-[7px]">
        {children}
      </div>
    </section>
  );
};

export default FormSection;
