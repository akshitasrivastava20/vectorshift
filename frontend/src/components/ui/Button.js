import React from 'react';

export const Button = ({ children, onClick, className = '', variant = 'default', ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-all';
  const variants = {
    default: 'bg-accent text-white px-3 py-2',
    ghost: 'bg-transparent text-[#2563eb] px-2 py-1',
  };
  const cls = `${base} ${variants[variant] || variants.default} ${className}`;
  return (
    <button className={cls} onClick={onClick} {...props}>{children}</button>
  );
};

export default Button;
