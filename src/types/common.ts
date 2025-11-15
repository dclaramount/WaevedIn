import React from 'react';

/**
 * Common Type Definitions
 * 
 * Shared types used across multiple components
 */

// Example: Base component props
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// Example: Size variants
export type Size = 'sm' | 'md' | 'lg' | 'xl';

// Example: Color variants
export type ColorVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error';

// Add more common types here as needed

