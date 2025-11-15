/**
 * Example usage of HeaderMenuOption component
 * This file demonstrates various ways to use the component
 */

import React from 'react';
import { HeaderMenuOption } from '../components/ui/HeaderMenuOption';

// Example 1: Basic usage with label and icon
export const BasicExample = () => {
  return (
    <HeaderMenuOption
      label="Home"
      icon={
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      }
      onClick={() => console.log('Home clicked')}
    />
  );
};

// Example 2: With description
export const WithDescriptionExample = () => {
  return (
    <HeaderMenuOption
      label="Profile"
      description="View your profile"
      icon={
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      }
      onClick={() => console.log('Profile clicked')}
    />
  );
};

// Example 3: With badge
export const WithBadgeExample = () => {
  return (
    <HeaderMenuOption
      label="Messages"
      icon={
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      }
      badge={3}
      onClick={() => console.log('Messages clicked')}
    />
  );
};

// Example 4: Active state
export const ActiveStateExample = () => {
  return (
    <HeaderMenuOption
      label="Dashboard"
      icon={
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      }
      active={true}
      onClick={() => console.log('Dashboard clicked')}
    />
  );
};

// Example 5: Custom dimensions (matching Figma instance)
export const CustomDimensionsExample = () => {
  return (
    <HeaderMenuOption
      width={200}
      height={112}
      label="Menu Option"
      icon={
        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      }
      onClick={() => console.log('Custom dimension option clicked')}
    />
  );
};

// Example 6: Different variants
export const VariantsExample = () => {
  return (
    <div className="flex gap-4">
      <HeaderMenuOption
        variant="dashed"
        label="Dashed"
        icon={<div className="w-6 h-6 bg-purple-600 rounded" />}
      />
      <HeaderMenuOption
        variant="solid"
        label="Solid"
        borderColor="#10B981"
        icon={<div className="w-6 h-6 bg-green-600 rounded" />}
      />
    </div>
  );
};

// Example 7: With custom content
export const CustomContentExample = () => {
  return (
    <HeaderMenuOption onClick={() => console.log('Custom content clicked')}>
      <div className="flex flex-col items-center gap-2">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
          C
        </div>
        <span className="text-sm font-medium text-gray-900">Custom</span>
      </div>
    </HeaderMenuOption>
  );
};

// Example 8: Header menu list (horizontal layout)
export const HeaderMenuListExample = () => {
  const [activeItem, setActiveItem] = React.useState('home');

  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: 'ℹ️' },
    { id: 'services', label: 'Services', icon: '⚙️' },
    { id: 'contact', label: 'Contact', icon: '📧', badge: 2 },
  ];

  return (
    <div className="flex gap-2">
      {menuItems.map((item) => (
        <HeaderMenuOption
          key={item.id}
          label={item.label}
          icon={<span className="text-2xl">{item.icon}</span>}
          badge={item.badge}
          active={activeItem === item.id}
          onClick={() => setActiveItem(item.id)}
        />
      ))}
    </div>
  );
};

// Example 9: Responsive usage
export const ResponsiveExample = () => {
  return (
    <HeaderMenuOption
      label="Responsive Option"
      icon={<div className="w-6 h-6 bg-purple-600 rounded" />}
      className="w-full sm:w-[200px] md:w-[250px] lg:w-[200px]"
      onClick={() => console.log('Responsive option clicked')}
    />
  );
};

// Example 10: Compact header menu (icon only)
export const CompactExample = () => {
  return (
    <div className="flex gap-2">
      <HeaderMenuOption
        icon={
          <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        }
        onClick={() => console.log('Icon only clicked')}
      />
      <HeaderMenuOption
        icon={
          <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        }
        onClick={() => console.log('Search clicked')}
      />
    </div>
  );
};

