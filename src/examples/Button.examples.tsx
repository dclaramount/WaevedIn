/**
 * Example usage of Button component
 * This file demonstrates various ways to use the component
 */

import React from 'react';
import { Button } from '../components/common/Button';

// Example 1: Basic usage
export const BasicExample = () => {
  return (
    <Button onClick={() => console.log('clicked')}>
      Click me
    </Button>
  );
};

// Example 2: Different variants
export const VariantsExample = () => {
  return (
    <div className="flex gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
    </div>
  );
};

// Example 3: Different sizes
export const SizesExample = () => {
  return (
    <div className="flex gap-4 items-center">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
};

// Example 4: Full width
export const FullWidthExample = () => {
  return (
    <Button fullWidth onClick={() => console.log('full width clicked')}>
      Full Width Button
    </Button>
  );
};

// Example 5: Disabled state
export const DisabledExample = () => {
  return (
    <div className="flex gap-4">
      <Button disabled>Disabled</Button>
      <Button disabled variant="secondary">Disabled Secondary</Button>
    </div>
  );
};

// Example 6: Custom dimensions (matching Figma instance)
export const CustomDimensionsExample = () => {
  return (
    <Button
      width={128}
      height={452}
      onClick={() => console.log('tall button clicked')}
    >
      <div className="flex flex-col items-center gap-2">
        <span>Tall</span>
        <span>Button</span>
        <span>452px</span>
      </div>
    </Button>
  );
};

// Example 7: With custom border color
export const CustomBorderExample = () => {
  return (
    <Button
      variant="outline"
      borderColor="#10B981"
      onClick={() => console.log('custom border clicked')}
    >
      Custom Border
    </Button>
  );
};

// Example 8: Submit button
export const SubmitExample = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Button type="submit">
        Submit Form
      </Button>
    </form>
  );
};

// Example 9: Button with icon/content
export const WithContentExample = () => {
  return (
    <Button onClick={() => console.log('icon button clicked')}>
      <div className="flex flex-col items-center gap-2">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
        <span>Add Item</span>
      </div>
    </Button>
  );
};

