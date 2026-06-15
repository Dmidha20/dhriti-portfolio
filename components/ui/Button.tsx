import { Icon } from '@iconify/react';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  download?: boolean;
  target?: string;
  rel?: string;
  variant?: 'filled' | 'outline';
  icon?: string;
  iconRight?: string;
  className?: string;
  onClick?: () => void;
}

const VARIANTS = {
  filled: [
    'inline-flex items-center gap-2 px-6 py-3',
    'bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl',
    'transition-all duration-200 shadow-lg shadow-indigo-500/25',
    'hover:shadow-indigo-500/40 hover:-translate-y-0.5',
  ].join(' '),
  outline: [
    'inline-flex items-center gap-2 px-6 py-3',
    'border border-indigo-500/40 hover:border-indigo-400',
    'text-gray-300 hover:text-white font-semibold rounded-xl',
    'transition-all duration-200 hover:bg-indigo-500/10 hover:-translate-y-0.5',
  ].join(' '),
};

export default function Button({
  children,
  href,
  download,
  target,
  rel,
  variant = 'filled',
  icon,
  iconRight,
  className = '',
  onClick,
}: ButtonProps) {
  const cls = `${VARIANTS[variant]} ${className}`.trimEnd();

  const content = (
    <>
      {icon     && <Icon icon={icon}      className="w-4 h-4 shrink-0" />}
      {children}
      {iconRight && <Icon icon={iconRight} className="w-4 h-4 shrink-0" />}
    </>
  );

  if (href) {
    return (
      <a href={href} download={download} target={target} rel={rel} className={cls}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls}>
      {content}
    </button>
  );
}
