import { forwardRef } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonProps
>(({ className, variant = 'primary', size = 'md', ...props }, ref) => {
  const baseClasses = 'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

  const variantClasses = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus-visible:ring-gray-500',
    outline: 'border border-indigo-600 text-indigo-600 hover:bg-indigo-50 focus-visible:ring-indigo-500',
    ghost: 'text-indigo-600 hover:bg-indigo-50 focus-visible:ring-indigo-500'
  };

  const sizeClasses = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 text-base',
    lg: 'h-11 px-5 text-lg'
  };

  return (
    <button
      ref={ref}
      className={[
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      ].join(' ')}
      {...props}
    />
  );
});

Button.displayName = 'Button';