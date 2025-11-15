import React from 'react';

/**
 * Sidebar Component
 * 
 * Layout component for side navigation. Add your implementation here.
 * 
 * @example
 * ```tsx
 * <Sidebar>
 *   <nav>Navigation items</nav>
 * </Sidebar>
 * ```
 */
export interface SidebarProps {
  children?: React.ReactNode;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  children,
  className = '',
}) => {
  // TODO: Implement sidebar component
  return (
    <aside className={`w-64 border-r ${className}`}>
      {children}
    </aside>
  );
};

export default Sidebar;

