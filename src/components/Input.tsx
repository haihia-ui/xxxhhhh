import React from 'react';
import { clsx } from 'clsx';

interface InputProps {
  placeholder?: string;
  type?: 'text' | 'password' | 'email' | 'tel';
  value?: string;
  onChange?: (value: string) => void;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
}

export function Input({
  placeholder,
  type = 'text',
  value,
  onChange,
  icon,
  rightIcon,
  className
}: InputProps) {
  return (
    <div className={clsx('relative', className)}>
      {icon && (
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        className={clsx(
          'w-full bg-gray-50 rounded-2xl px-5 py-4 text-gray-800 placeholder:text-gray-400 border-2 border-transparent focus:border-violet-300 focus:outline-none transition-colors',
          icon && 'pl-14',
          rightIcon && 'pr-14'
        )}
      />
      {rightIcon && (
        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer">
          {rightIcon}
        </div>
      )}
    </div>
  );
}
