import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'orange' | 'green';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "px-8 py-3 font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-dark-bg";

  const variantClasses = {
    primary: "bg-brand-blue text-white hover:bg-blue-500 focus:ring-brand-blue",
    secondary: "bg-transparent border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white",
    orange: "bg-brand-orange text-white hover:bg-orange-400 focus:ring-brand-orange",
    green: "bg-brand-green text-gray-900 hover:bg-green-400 focus:ring-brand-green",
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;