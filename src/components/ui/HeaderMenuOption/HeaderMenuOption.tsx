import React from 'react';

export interface HeaderMenuOptionProps {
  /**
   * Option label or text
   */
  label?: string;
  /**
   * Option description or secondary text
   */
  description?: string;
  /**
   * Icon component to display
   */
  icon?: React.ReactNode;
  /**
   * Badge or count to display
   */
  badge?: string | number;
  /**
   * Variant style: 'default' | 'dashed' | 'solid'
   */
  variant?: 'default' | 'dashed' | 'solid';
  /**
   * Border color (hex code)
   */
  borderColor?: string;
  /**
   * Active/selected state
   */
  active?: boolean;
  /**
   * Custom width (defaults to 200px from Figma)
   */
  width?: string | number;
  /**
   * Custom height (defaults to 112px from Figma, but can be auto)
   */
  height?: string | number;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Click handler
   */
  onClick?: () => void;
  /**
   * Custom content (overrides label/description/icon)
   */
  children?: React.ReactNode;
}

export const HeaderMenuOption: React.FC<HeaderMenuOptionProps> = ({
  label,
  description,
  icon,
  badge,
  variant = 'dashed',
  borderColor = '#8A38F5',
  active = false,
  width,
  height,
  className = '',
  onClick,
  children,
}) => {
  const getBorderClasses = () => {
    switch (variant) {
      case 'solid':
        return 'border-solid';
      case 'dashed':
        return 'border-dashed';
      default:
        return 'border-dashed';
    }
  };

  // Build className array for better Tailwind compatibility
  const baseClasses = [
    'box-border',
    'flex',
    'flex-col',
    'items-center',
    'p-5',
    'gap-5',
    getBorderClasses(),
    'border',
    'rounded-[5px]',
    'flex-none',
    'flex-grow-0',
    'transition-all',
    'duration-200',
  ];

  // Width handling
  if (width) {
    // Width will be handled via inline style
  } else {
    baseClasses.push('w-[200px]'); // Default from Figma
  }

  // Active state
  if (active) {
    baseClasses.push('bg-purple-50', 'border-purple-600');
  }

  // Interactive state
  if (onClick) {
    baseClasses.push(
      'cursor-pointer',
      'hover:opacity-80',
      'hover:bg-purple-50',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-purple-500',
      'focus:ring-offset-2'
    );
  }

  if (className) {
    baseClasses.push(className);
  }

  const optionClasses = baseClasses.filter(Boolean).join(' ');

  // Apply border color and dimensions via inline style
  const optionStyle: React.CSSProperties = {
    borderColor: borderColor,
    ...(width && { width: typeof width === 'number' ? `${width}px` : width }),
    ...(height && { height: typeof height === 'number' ? `${height}px` : height }),
  };

  // If children are provided, render them directly
  if (children) {
    return (
      <div
        className={optionClasses}
        style={optionStyle}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        } : undefined}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={optionClasses}
      style={optionStyle}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      } : undefined}
    >
      {icon && (
        <div className="flex items-center justify-center">
          {icon}
        </div>
      )}

      <div className="flex flex-col items-center gap-1 text-center w-full">
        {label && (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
              {label}
            </span>
            {badge !== undefined && (
              <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium bg-purple-100 text-purple-800 rounded-full">
                {badge}
              </span>
            )}
          </div>
        )}
        {description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate w-full">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default HeaderMenuOption;

