import type { ReactNode } from 'react';

interface SectionHeadingProps {
  children: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  children,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`flex flex-col ${align === 'center' ? 'items-center text-center' : ''} ${className}`}>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        {children}
      </h2>
      <div className={`w-12 h-1 bg-indigo-600 mb-6 ${align === 'center' ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className="text-gray-500 dark:text-gray-400 text-sm -mt-2 mb-6">{subtitle}</p>
      )}
    </div>
  );
}
