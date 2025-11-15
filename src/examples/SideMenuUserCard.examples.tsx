/**
 * Example usage of SideMenuUserCard component
 * This file demonstrates various ways to use the component
 */

import React from 'react';
import { SideMenuUserCard } from '../components/ui/SideMenuUserCard';

// Example 1: Basic usage with default props
export const BasicExample = () => {
  return (
    <SideMenuUserCard />
  );
};

// Example 2: With custom name and email
export const CustomContentExample = () => {
  return (
    <SideMenuUserCard
      name="Alice Johnson"
      email="alice.johnson@company.com"
    />
  );
};

// Example 3: With avatar image
export const AvatarExample = () => {
  return (
    <SideMenuUserCard
      name="Bob Smith"
      email="bob.smith@company.com"
      avatar="https://i.pravatar.cc/150?img=12"
    />
  );
};

// Example 4: With custom icon (using React icon library)
export const IconExample = () => {
  return (
    <SideMenuUserCard
      name="Charlie Brown"
      email="charlie@company.com"
      icon={
        <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-white text-xl">
          CB
        </div>
      }
    />
  );
};

// Example 5: With click handler
export const InteractiveExample = () => {
  const handleClick = () => {
    alert('User card clicked!');
  };

  return (
    <SideMenuUserCard
      name="Diana Prince"
      email="diana@company.com"
      onClick={handleClick}
    />
  );
};

// Example 6: Different variants
export const VariantsExample = () => {
  return (
    <div className="flex gap-4">
      <SideMenuUserCard
        name="Dashed Border"
        email="dashed@example.com"
        variant="dashed"
      />
      <SideMenuUserCard
        name="Solid Border"
        email="solid@example.com"
        variant="solid"
        borderColor="#10B981"
      />
    </div>
  );
};

// Example 7: Responsive usage
export const ResponsiveExample = () => {
  return (
    <SideMenuUserCard
      name="Responsive User"
      email="responsive@example.com"
      className="w-full sm:w-[200px] md:w-[250px] lg:w-[200px]"
    />
  );
};

// Example 8: Full customization
export const FullCustomizationExample = () => {
  return (
    <SideMenuUserCard
      name="Fully Customized"
      email="custom@example.com"
      variant="dashed"
      borderColor="#EF4444"
      className="shadow-lg hover:shadow-xl"
      onClick={() => console.log('Custom card clicked')}
    />
  );
};

