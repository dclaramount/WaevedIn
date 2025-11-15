/**
 * Spacing Constants
 * 
 * Spacing scale from Figma design system
 * These values should match your Figma spacing tokens
 */

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px', // Used in SideMenuUserCard
  '2xl': '24px',
  '3xl': '32px',
  '4xl': '40px',
  '5xl': '48px',
} as const;

// Common spacing values
export const cardPadding = spacing.xl; // 20px
export const cardGap = spacing.xl; // 20px

