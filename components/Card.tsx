
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`
      bg-light-card dark:bg-dark-card 
      rounded-lg shadow-md dark:shadow-2xl 
      p-6 
      transition-all duration-300 
      hover:shadow-xl dark:hover:shadow-brand-blue/20
      hover:-translate-y-2 
      border border-gray-200 dark:border-gray-800
      ${className}
    `}>
      {children}
    </div>
  );
};

export default Card;
