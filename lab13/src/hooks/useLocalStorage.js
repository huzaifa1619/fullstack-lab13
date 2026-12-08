import { useEffect, useState } from 'react';

// Read JSON at key or fall back to initial. Return the value and a stable state setter.
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) return JSON.parse(saved);
    } catch {
      // Use the initial value when storage is blocked or the JSON is invalid.
    }
    return typeof initial === 'function' ? initial() : initial;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // State still works when the browser cannot write to storage.
    }
  }, [key, value]);

  return [value, setValue];
}
