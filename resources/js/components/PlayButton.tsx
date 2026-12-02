import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { Play } from 'lucide-react';
import { color } from 'motion/react';
import React from 'react';

interface PulseButtonProps {
  link?: string;
  buttonType?: 'Link' | 'a' | 'Button';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: 'green' | 'orange';
}

const PulseButton: React.FC<PulseButtonProps> = ({
  link = '#',
  className,
  size = 'md',
  buttonType = 'a',
  color = 'orange',
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const iconSizes = {
    sm: 'size-4',
    md: 'size-6',
    lg: 'size-8',
  };

  const colorClass =
    color === 'green'
      ? 'bg-[var(--wwf-primary)]'
      : 'bg-[var(--wwf-secondry)]';

  if (buttonType === "Link") {
    return (
      <div
        className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex items-center justify-center rounded-full z-10 pulse-button hover:scale-110 transition-all duration-500", sizeClasses[size], className, colorClass,)}
      >
        <Link
          href={link}
          className="popup-button relative w-full h-full rounded-full flex justify-center items-center"
        >
          <Play className={`text-white ${iconSizes[size]} shrink-0`} />
        </Link>
      </div>
    )
  }
  if (buttonType === "Button") {
    return (
      <div
        className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex items-center justify-center rounded-full z-10 pulse-button hover:scale-110 transition-all duration-500", sizeClasses[size], className, colorClass,)}
      >
        <button
          className="popup-button cursor-pointer relative w-full h-full rounded-full flex justify-center items-center"
        >
          <Play className={`text-white ${iconSizes[size]} shrink-0`} />
        </button>
      </div>
    )
  }

  return (
    <div
      className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex items-center justify-center rounded-full z-10 pulse-button hover:scale-110 transition-all duration-500", sizeClasses[size], className, colorClass,)}
    >
      <a
        href={link}
        className="popup-button relative w-full h-full rounded-full flex justify-center items-center"
      >
        <Play className={`text-white ${iconSizes[size]} shrink-0`} />
      </a>
    </div>
  );
};

export default PulseButton;