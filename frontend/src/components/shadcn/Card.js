export const Card = ({ children, className = '' }) => {
  return (
    <div className={`rounded-lg p-4 bg-slate-800 border border-slate-700 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
