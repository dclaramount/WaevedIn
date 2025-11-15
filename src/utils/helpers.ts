/**
 * Helper Utility Functions
 * 
 * General-purpose helper functions used across the application
 */

/**
 * Combines class names into a single string
 * Useful for conditional className composition
 */
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Formats a date to a readable string
 */
export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString();
};

/**
 * Truncates text to a specified length
 */
export const truncate = (text: string, length: number): string => {
  if (text.length <= length) return text;
  return text.slice(0, length) + '...';
};

// Add more helper functions here as needed

