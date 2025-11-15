import React from 'react';

export interface SideMenuUserCardProps {
  /**
   * User's name or display text
   */
  name?: string;
  /**
   * User's email or secondary text
   */
  email?: string;
  /**
   * Avatar image URL or icon
   */
  avatar?: string | React.ReactNode;
  /**
   * Custom icon component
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
   * Additional CSS classes
   */
  className?: string;
  /**
   * Click handler
   */
  onClick?: () => void;
}

export const SideMenuUserCard: React.FC<SideMenuUserCardProps> = ({
  name = 'User Name',
  email = 'user@example.com',
  avatar,
  icon,
  variant = 'dashed',
  borderColor = '#8A38F5',
  className = '',
  onClick,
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
    'w-[200px]',
    'h-[172px]',
    getBorderClasses(),
    'border',
    'rounded-[5px]',
    'flex-none',
    'flex-grow-0',
    'transition-all',
    'duration-200',
  ];

  if (onClick) {
    baseClasses.push('cursor-pointer', 'hover:opacity-80', 'focus:outline-none', 'focus:ring-2', 'focus:ring-purple-500', 'focus:ring-offset-2');
  }

  if (className) {
    baseClasses.push(className);
  }

  const cardClasses = baseClasses.filter(Boolean).join(' ');

  // Apply border color via inline style for custom colors
  const borderStyle: React.CSSProperties = {
    borderColor: borderColor,
  };

  const renderAvatar = () => {
    if (icon) {
      return <div className="flex items-center justify-center">{icon}</div>;
    }
    
    if (avatar) {
      if (typeof avatar === 'string') {
        return (
          <img
            src={avatar}
            alt={name}
            className="w-12 h-12 rounded-full object-cover"
          />
        );
      }
      return <div className="flex items-center justify-center">{avatar}</div>;
    }
    
    // Default avatar placeholder
    return (
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
        {name.charAt(0).toUpperCase()}
      </div>
    );
  };

  return (
    <article
      className={cardClasses}
      style={borderStyle}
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
      {renderAvatar()}
      
      <div className="flex flex-col items-center gap-1 text-center">
        {name && (
          <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate w-full">
            {name}
          </h3>
        )}
        {email && (
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate w-full">
            {email}
          </p>
        )}
      </div>
    </article>
  );
};

export default SideMenuUserCard;

