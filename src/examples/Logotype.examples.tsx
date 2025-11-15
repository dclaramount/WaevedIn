/**
 * Example usage of Logotype component
 * This file demonstrates various ways to use the component
 */

import React from 'react';
import { Logotype } from '../components/ui/Logotype';

// Example 1: Basic usage with image
export const ImageLogoExample = () => {
  return (
    <Logotype
      src="https://via.placeholder.com/189x161/8A38F5/FFFFFF?text=LOGO"
      alt="Company Logo"
    />
  );
};

// Example 2: Text-based logo
export const TextLogoExample = () => {
  return (
    <Logotype
      text="ACME"
      onClick={() => console.log('Logo clicked')}
    />
  );
};

// Example 3: Icon-based logo
export const IconLogoExample = () => {
  return (
    <Logotype
      icon={
        <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      }
      onClick={() => console.log('Logo clicked')}
    />
  );
};

// Example 4: Clickable logo (navigation)
export const ClickableLogoExample = () => {
  return (
    <Logotype
      src="https://via.placeholder.com/189x161/8A38F5/FFFFFF?text=LOGO"
      alt="Home"
      onClick={() => console.log('Navigate to home')}
    />
  );
};

// Example 5: Custom dimensions (matching Figma instance)
export const CustomDimensionsExample = () => {
  return (
    <Logotype
      width={189}
      height={161}
      src="https://via.placeholder.com/189x161/8A38F5/FFFFFF?text=LOGO"
      alt="Logo"
    />
  );
};

// Example 6: Different variants
export const VariantsExample = () => {
  return (
    <div className="flex gap-4">
      <Logotype
        variant="dashed"
        text="Dashed"
      />
      <Logotype
        variant="solid"
        text="Solid"
        borderColor="#10B981"
      />
    </div>
  );
};

// Example 7: Custom colors
export const CustomColorsExample = () => {
  return (
    <div className="flex gap-4">
      <Logotype
        text="Dark"
        backgroundColor="#000000"
        borderColor="#FFFFFF"
      />
      <Logotype
        text="Light"
        backgroundColor="#FFFFFF"
        borderColor="#8A38F5"
      />
      <Logotype
        text="Green"
        backgroundColor="#10B981"
        borderColor="#FFFFFF"
      />
    </div>
  );
};

// Example 8: With custom content
export const CustomContentExample = () => {
  return (
    <Logotype onClick={() => console.log('Custom logo clicked')}>
      <div className="flex flex-col items-center justify-center w-full h-full gap-2">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
          C
        </div>
        <span className="text-white font-semibold text-sm">Company</span>
      </div>
    </Logotype>
  );
};

// Example 9: Responsive logo
export const ResponsiveExample = () => {
  return (
    <Logotype
      src="https://via.placeholder.com/189x161/8A38F5/FFFFFF?text=LOGO"
      alt="Logo"
      className="w-full sm:w-[189px] md:w-[250px] lg:w-[189px]"
    />
  );
};

// Example 10: Logo with different sizes
export const SizeVariationsExample = () => {
  return (
    <div className="flex gap-4 items-center">
      <Logotype
        width={100}
        height={85}
        text="Small"
      />
      <Logotype
        width={189}
        height={161}
        text="Default"
      />
      <Logotype
        width={250}
        height={213}
        text="Large"
      />
    </div>
  );
};

// Example 11: Header with logo
export const HeaderWithLogoExample = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-900">
      <Logotype
        text="ACME"
        onClick={() => console.log('Navigate to home')}
      />
      <nav className="flex gap-4">
        <a href="#" className="text-white">Home</a>
        <a href="#" className="text-white">About</a>
        <a href="#" className="text-white">Contact</a>
      </nav>
    </header>
  );
};

// Example 12: Logo with priority (image overrides text)
export const PriorityExample = () => {
  return (
    <div className="flex gap-4">
      {/* Image takes priority */}
      <Logotype
        src="https://via.placeholder.com/189x161/8A38F5/FFFFFF?text=IMG"
        text="This text won't show"
        alt="Logo"
      />
      {/* Text shows when no image */}
      <Logotype
        text="Text Logo"
      />
    </div>
  );
};

