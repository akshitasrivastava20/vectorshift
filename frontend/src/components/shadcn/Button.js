export const ShadButton = ({ children, onClick, variant = 'default', className = '', ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none';
  const variants = {
    default: 'bg-sky-500 text-white hover:bg-sky-600 px-3 py-2',
    ghost: 'bg-transparent text-sky-300 px-2 py-1 hover:bg-white/5',
  };
  const cls = `${base} ${variants[variant] || variants.default} ${className}`;
  return (
    <button className={cls} onClick={onClick} {...props}>{children}</button>
  );
};

export default ShadButton;
