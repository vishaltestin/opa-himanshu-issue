import React from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface InfoBannerProps {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const variants = {
  info: {
    bg: 'bg-section-energy/10 border-section-energy/20',
    icon: Info,
    iconColor: 'text-section-energy',
    textColor: 'text-section-energy',
  },
  success: {
    bg: 'bg-primary/10 border-primary/20',
    icon: CheckCircle,
    iconColor: 'text-primary',
    textColor: 'text-primary',
  },
  warning: {
    bg: 'bg-yellow-50 border-yellow-200',
    icon: AlertTriangle,
    iconColor: 'text-yellow-500',
    textColor: 'text-yellow-500',
  },
  error: {
    bg: 'bg-destructive/10 border-destructive/20',
    icon: AlertCircle,
    iconColor: 'text-destructive',
    textColor: 'text-destructive',
  },
};

export const InfoBanner: React.FC<InfoBannerProps> = ({
  variant = 'info',
  title,
  children,
  className,
}) => {
  const config = variants[variant];
  const Icon = config.icon;

  return (
    <Alert className={cn(config.bg, 'border', className)}>
      <Icon className={cn('h-4 w-4', config.iconColor)} />
      <AlertDescription className={cn('text-sm', config.textColor)}>
        {title && <strong className="block mb-1">{title}</strong>}
        {children}
      </AlertDescription>
    </Alert>
  );
};

export default InfoBanner;
