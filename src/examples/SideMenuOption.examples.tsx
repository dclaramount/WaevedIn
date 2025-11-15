/**
 * Example usage of SideMenuOption component
 * This file demonstrates various ways to use the component
 */

import React from 'react';
import { SideMenuOption } from '../components/ui/SideMenuOption';

// Example 1: Basic usage with label and icon
export const BasicExample = () => {
  return (
    <SideMenuOption
      label="Dashboard"
      icon={
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      }
      onClick={() => console.log('Dashboard clicked')}
    />
  );
};

// Example 2: With description
export const WithDescriptionExample = () => {
  return (
    <SideMenuOption
      label="Settings"
      description="Manage your preferences"
      icon={
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      }
      onClick={() => console.log('Settings clicked')}
    />
  );
};

// Example 3: With badge
export const WithBadgeExample = () => {
  return (
    <SideMenuOption
      label="Notifications"
      icon={
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      }
      badge={5}
      onClick={() => console.log('Notifications clicked')}
    />
  );
};

// Example 4: Active state
export const ActiveStateExample = () => {
  return (
    <SideMenuOption
      label="Home"
      icon={
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      }
      active={true}
      onClick={() => console.log('Home clicked')}
    />
  );
};

// Example 5: Custom dimensions (matching Figma instance)
export const CustomDimensionsExample = () => {
  return (
    <SideMenuOption
      width={200}
      height={428}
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
      <SideMenuOption
        variant="dashed"
        label="Dashed"
        icon={<div className="w-6 h-6 bg-purple-600 rounded" />}
      />
      <SideMenuOption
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
    <SideMenuOption onClick={() => console.log('Custom content clicked')}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
          C
        </div>
        <div className="text-center">
          <h3 className="text-sm font-semibold text-gray-900">Custom Content</h3>
          <p className="text-xs text-gray-500 mt-1">With custom layout</p>
        </div>
      </div>
    </SideMenuOption>
  );
};

// Example 8: Menu list
export const MenuListExample = () => {
  const [activeItem, setActiveItem] = React.useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', badge: 5 },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <div className="flex flex-col gap-2">
      {menuItems.map((item) => (
        <SideMenuOption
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
    <SideMenuOption
      label="Responsive Option"
      icon={<div className="w-6 h-6 bg-purple-600 rounded" />}
      className="w-full sm:w-[200px] md:w-[250px] lg:w-[200px]"
      onClick={() => console.log('Responsive option clicked')}
    />
  );
};

