import { useState, useCallback } from 'react';

/**
 * useToggle Hook
 * 
 * Hook for managing boolean state with toggle functionality
 * 
 * @example
 * ```tsx
 * const [isOpen, toggle] = useToggle(false);
 * <button onClick={toggle}>Toggle</button>
 * ```
 */
export const useToggle = (
  initialValue: boolean = false
): [boolean, () => void, (value: boolean) => void] => {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  const setToggle = useCallback((newValue: boolean) => {
    setValue(newValue);
  }, []);

  return [value, toggle, setToggle];
};

