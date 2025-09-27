
import React, { useState } from 'react';

// --- STYLED INPUT ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.FC<{ className?: string }>;
}
export const Input: React.FC<InputProps> = ({ icon, ...props }) => {
  const IconComponent = icon;
  return (
    <div className="relative">
      {IconComponent && <IconComponent className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />}
      <input
        {...props}
        className={`w-full px-4 py-3 bg-gray-100 dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-colors duration-200 ${IconComponent ? 'pl-11' : ''}`}
      />
    </div>
  );
};

// --- STYLED TEXTAREA ---
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}
export const Textarea: React.FC<TextareaProps> = (props) => {
  return (
    <textarea
      {...props}
      className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-colors duration-200"
    />
  );
};

// --- STYLED SELECT ---
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    children: React.ReactNode;
}
export const Select: React.FC<SelectProps> = ({ children, ...props }) => {
  return (
    <div className="relative">
      <select
        {...props}
        className="w-full px-4 py-3 appearance-none bg-gray-100 dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-colors duration-200"
      >
        {children}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
        </svg>
      </div>
    </div>
  );
};

// --- STYLED FILE INPUT ---
interface FileInputProps {
    label: string;
    required?: boolean;
    accept?: string;
    id: string;
}
export const FileInput: React.FC<FileInputProps> = ({ label, required, accept, id }) => {
    const [fileName, setFileName] = useState('No file chosen');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        } else {
            setFileName('No file chosen');
        }
    };

    return (
        <div>
            <label className="block text-sm font-medium mb-2">{label}</label>
            <label
                htmlFor={id}
                className="flex items-center justify-between w-full px-4 py-3 bg-gray-100 dark:bg-gray-900/50 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-brand-blue transition-colors duration-200"
            >
                <span className="text-gray-500 dark:text-gray-400 truncate pr-4">{fileName}</span>
                <span className="ml-auto px-4 py-1 text-sm font-semibold text-brand-blue bg-brand-blue/10 rounded-full flex-shrink-0">
                    Choose File
                </span>
            </label>
             <input
                type="file"
                id={id}
                accept={accept}
                required={required}
                className="absolute w-0 h-0 opacity-0"
                onChange={handleFileChange}
            />
        </div>
    );
};
