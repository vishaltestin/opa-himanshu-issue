import React from 'react';
import { Link } from '@inertiajs/react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  url: string;
  label: string;
}

interface BreadcrumbsProps {
  disabled?: boolean;
  title?: string;
  items?: BreadcrumbItem[];
  showHome?: boolean;
  showCurrent?: boolean;
  titleAfter?: React.ReactNode;
  titleBefore?: React.ReactNode;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  disabled = false,
  title = '',
  items = [],
  showHome = false,
  showCurrent = false,
  titleAfter = '',
  titleBefore = ''
}) => {
  if (disabled) return null;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        {title && (
          <h2 className="text-xl font-bold text-gray-700 dark:text-white/90 flex justify-center items-center gap-2">
            {titleBefore}
            {title}
            {titleAfter}
          </h2>
        )}

        {(items.length > 0 || showHome || showCurrent) && (
          <nav>
            <ol className="flex items-center gap-1.5 pe-2">
              {showHome && (
                <li>
                  <Link
                    href="/admin/dashboard"
                    className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
                  >
                    <Home className="w-4 h-4" />
                    Home
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </li>
              )}

              {items.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.url}
                    className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
                  >
                    {item.label}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </li>
              ))}

              {showCurrent && title && (
                <li className="text-sm text-gray-700 dark:text-white/90">
                  {title}
                </li>
              )}
            </ol>
          </nav>
        )}
      </div>
    </>
  );
};

export default Breadcrumbs;