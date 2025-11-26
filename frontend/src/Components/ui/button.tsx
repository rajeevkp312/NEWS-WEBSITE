import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline' | 'destructive' | 'ghost' | 'signin';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  asChild?: boolean;
};

export function Button({ variant = 'default', size = 'md', className = '', asChild, children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-md transition-colors';
  const variants: Record<string, string> = {
    default: 'bg-primary text-primary-foreground hover:opacity-90',
    outline: 'border border-blue-200 hover:bg-blue-50 dark:hover:bg-blue-900/20',
    destructive: 'bg-red-600 text-white hover:bg-red-700',
    ghost: 'bg-transparent hover:bg-blue-50 dark:hover:bg-blue-900/20',
    signin: 'bg-transparent hover:bg-blue-50 dark:hover:bg-blue-900/30',
  };
  const sizes: Record<string, string> = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
    icon: 'p-2',
  };
  
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      className: `${(children.props as any).className || ''} ${classes}`.trim(),
      ...props
    });
  }
  
  return <button className={classes} {...props}>{children}</button>;
}

export default Button;
