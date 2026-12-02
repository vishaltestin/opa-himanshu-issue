import React from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface FormCardProps {
  title?: string;
  description?: string;
  headerActions?: React.ReactNode;
  headerContent?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const FormCard: React.FC<FormCardProps> = ({
  title,
  description,
  headerActions,
  headerContent,
  children,
  className,
}) => {
  return (
    <Card className={cn(
      'shadow-xl shadow-slate-200/50 border border-slate-200/60 bg-white p-4 md:p-12 rounded-3xl',
      className
    )}>
      <CardHeader className="px-0 pb-6">
        <div className="flex flex-col items-start">
          <div className='flex w-full justify-between flex-col gap-4 sm:flex-row items-center mb-4'>
            {title ? (
              <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">
                {title}
              </CardTitle>
            ) : (
              <CardDescription className="max-w-prose text-base">
                {description}
              </CardDescription>
            )}
            {headerActions && (
              <div className="flex flex-wrap gap-2 justify-between">
                {headerActions}
              </div>
            )}
          </div>
          {description && title && (
            <CardDescription className="max-w-prose mt-2 text-base">
              {description}
            </CardDescription>
          )}
        </div>
        {headerContent}
      </CardHeader>
      <CardContent className='px-0'>
        {children}
      </CardContent>
    </Card>
  );
};

export default FormCard;
