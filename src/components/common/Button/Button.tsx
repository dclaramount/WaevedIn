import React from 'react';

export interface ButtonProps {
  /**
   * Button content
   */
  children: React.ReactNode;
  /**
   * Click handler
   */
  onClick?: () => void;
  /**
   * Button variant: 'primary' | 'secondary' | 'outline'
   */
  variant?: 'primary' | 'secondary' | 'outline';
  /**
   * Button size: 'sm' | 'md' | 'lg'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Button type
   */
  type?: 'button' | 'submit' | 'reset';
  /**
   * Disabled state
   */
  disabled?: boolean;
  /**
   * Full width button
   */
  fullWidth?: boolean;
  /**
   * Border color (hex code) - defaults to #8A38F5 from Figma
   */
  borderColor?: string;
  /**
   * Custom width (defaults to 128px from Figma)
   */
  width?: string | number;
  /**
   * Custom height (defaults to auto, but Figma shows 452px for specific instance)
   */
  height?: string | number;
  /**
   * Additional CSS classes
   */
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  fullWidth = false,
  borderColor = '#8A38F5',
  width,
  height,
  className = '',
}) => {
  // Build className array for better Tailwind compatibility
  const baseClasses = [
    'box-border',
    'flex',
    'flex-col',
    'items-center',
    'p-5',
    'gap-5',
    'border',
    'border-dashed',
    'rounded-[5px]',
    'flex-none',
    'flex-grow-0',
    'transition-all',
    'duration-200',
    'font-medium',
    'text-center',
  ];

  // Size variants
  const sizeClasses = {
    sm: 'text-sm min-h-[36px]',
    md: 'text-base min-h-[44px]',
    lg: 'text-lg min-h-[52px]',
  };

  baseClasses.push(sizeClasses[size]);

  // Variant styles
  if (variant === 'primary') {
    baseClasses.push('bg-purple-600', 'text-white', 'hover:bg-purple-700', 'active:bg-purple-800');
  } else if (variant === 'secondary') {
    baseClasses.push('bg-gray-200', 'text-gray-900', 'hover:bg-gray-300', 'active:bg-gray-400');
  } else if (variant === 'outline') {
    baseClasses.push('bg-transparent', 'text-purple-600', 'hover:bg-purple-50', 'active:bg-purple-100');
  }

  // Width handling
  if (fullWidth) {
    baseClasses.push('w-full');
  } else if (width) {
    // Width will be handled via inline style
  } else {
    baseClasses.push('w-[128px]'); // Default from Figma
  }

  // Disabled state
  if (disabled) {
    baseClasses.push('opacity-50', 'cursor-not-allowed');
  } else if (onClick) {
    baseClasses.push('cursor-pointer');
  }

  if (className) {
    baseClasses.push(className);
  }

  const buttonClasses = baseClasses.filter(Boolean).join(' ');

  // Apply custom styles via inline style
  const buttonStyle: React.CSSProperties = {
    borderColor: borderColor,
    ...(width && { width: typeof width === 'number' ? `${width}px` : width }),
    ...(height && { height: typeof height === 'number' ? `${height}px` : height }),
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClasses}
      style={buttonStyle}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
