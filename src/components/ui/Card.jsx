const Card = ({ children, className = '', padding = 'p-6' }) => {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 ${padding} ${className}`}>
      {children}
    </div>
  );
};

export default Card; 