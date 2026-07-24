import React from 'react';

export const Button = ({ children, className, onClick, disabled, size, variant = 'default' }) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none';
  
  const variants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/ disabled:opacity-50 disabled:cursor-not-allowed',
    outline: 'border border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-50',
    ghost: 'text-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-50',
  };
  
  const sizes = {
    sm: 'px-3 py-1 text-sm',
    default: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  
  const variantStyle = variants[variant] || variants.default;
  const sizeStyle = sizes[size] || sizes.default;
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyle} ${sizeStyle} ${className} shadow-sm focus:ring-2 focus:ring-primary/30`}
    >
      {children}
    </button>
  );
};
