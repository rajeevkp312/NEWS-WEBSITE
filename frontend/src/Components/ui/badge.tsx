import React from 'react';

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'secondary' | 'outline' | 'destructive';
};

export function Badge({ variant = 'default', className = '', ...props }: BadgeProps) {
  const base = 'inline-flex items-center rounded-full px-2 py-1 text-xs font-medium';
  const variants: Record<string, string> = {
    default: 'bg-blue-600 text-white',
    secondary: 'bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200',
    outline: 'border border-blue-200 text-blue-700',
    destructive: 'bg-red-600 text-white',
  };
  return <span className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export default Badge;
