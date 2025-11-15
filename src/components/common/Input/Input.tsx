import React from 'react';

/**
 * Input Component
 * 
 * A reusable input component. Add your implementation here.
 * 
 * @example
 * ```tsx
 * <Input
 *   type="text"
 *   placeholder="Enter text..."
 *   value={value}
 *   onChange={(e) => setValue(e.target.value)}
 * />
 * ```
 */
export interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
}) => {
  // TODO: Implement input component
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`px-4 py-2 border rounded ${className}`}
    />
  );
};

export default Input;

