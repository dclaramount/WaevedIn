import React from 'react';

/**
 * Header Component
 * 
 * Layout component for page headers. Add your implementation here.
 * 
 * @example
 * ```tsx
 * <Header title="My App" />
 * ```
 */
export interface HeaderProps {
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  children,
  className = '',
}) => {
  // TODO: Implement header component
  return (
    <header className={`p-4 border-b ${className}`}>
      {title && <h1 className="text-xl font-bold">{title}</h1>}
      {children}
    </header>
  );
};

export default Header;

