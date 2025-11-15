import React from 'react';

export interface LogotypeProps {
  /**
   * Logo image source URL
   */
  src?: string;
  /**
   * Alt text for logo image
   */
  alt?: string;
  /**
   * Text-based logo content
   */
  text?: string;
  /**
   * Icon component for logo
   */
  icon?: React.ReactNode;
  /**
   * Variant style: 'default' | 'dashed' | 'solid'
   */
  variant?: 'default' | 'dashed' | 'solid';
  /**
   * Border color (hex code)
   */
  borderColor?: string;
  /**
   * Background color (hex code) - defaults to #202020 from Figma
   */
  backgroundColor?: string;
  /**
   * Custom width (defaults to 189px from Figma)
   */
  width?: string | number;
  /**
   * Custom height (defaults to 161px from Figma)
   */
  height?: string | number;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Click handler (makes logo clickable)
   */
  onClick?: () => void;
  /**
   * Custom content (overrides src/text/icon)
   */
  children?: React.ReactNode;
}

export const Logotype: React.FC<LogotypeProps> = ({
  src,
  alt = 'Logo',
  text,
  icon,
  variant = 'dashed',
  borderColor = '#8A38F5',
  backgroundColor = '#202020',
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
    'items-center',
    'justify-center',
    getBorderClasses(),
    'border',
    'rounded-[5px]',
    'flex-none',
    'flex-grow-0',
    'transition-all',
    'duration-200',
    'overflow-hidden',
  ];

  // Width handling
  if (width) {
    // Width will be handled via inline style
  } else {
    baseClasses.push('w-[189px]'); // Default from Figma
  }

  // Height handling
  if (height) {
    // Height will be handled via inline style
  } else {
    baseClasses.push('h-[161px]'); // Default from Figma
  }

  // Interactive state
  if (onClick) {
    baseClasses.push(
      'cursor-pointer',
      'hover:opacity-90',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-purple-500',
      'focus:ring-offset-2'
    );
  }

  if (className) {
    baseClasses.push(className);
  }

  const logotypeClasses = baseClasses.filter(Boolean).join(' ');

  // Apply colors and dimensions via inline style
  const logotypeStyle: React.CSSProperties = {
    backgroundColor: backgroundColor,
    borderColor: borderColor,
    ...(width && { width: typeof width === 'number' ? `${width}px` : width }),
    ...(height && { height: typeof height === 'number' ? `${height}px` : height }),
  };

  // If children are provided, render them directly
  if (children) {
    return (
      <div
        className={logotypeClasses}
        style={logotypeStyle}
        onClick={onClick}
        role={onClick ? 'button' : 'img'}
        aria-label={alt}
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

  // Render based on provided props
  const renderLogo = () => {
    if (src) {
      return (
        <img
          src={src}
          alt={alt}
          className="max-w-full max-h-full object-contain"
        />
      );
    }

    if (icon) {
      return (
        <div className="flex items-center justify-center w-full h-full">
          {icon}
        </div>
      );
    }

    if (text) {
      return (
        <div className="flex items-center justify-center w-full h-full">
          <span className="text-white font-bold text-xl md:text-2xl">
            {text}
          </span>
        </div>
      );
    }

    // Default placeholder
    return (
      <div className="flex items-center justify-center w-full h-full">
        <span className="text-white font-bold text-xl opacity-50">
          LOGO
        </span>
      </div>
    );
  };

  return (
    <div
      className={logotypeClasses}
      style={logotypeStyle}
      onClick={onClick}
      role={onClick ? 'button' : 'img'}
      aria-label={alt}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      } : undefined}
    >
      {renderLogo()}
    </div>
  );
};

export default Logotype;

