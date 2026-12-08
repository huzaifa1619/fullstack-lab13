import { useEffect } from 'react';

// Call handler for key presses outside editable controls. Return no value.
export function useKeyPress(key, handler) {
  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target;
      if (event.defaultPrevented || event.isComposing || event.repeat
        || event.ctrlKey || event.metaKey || event.altKey
        || event.key.toLowerCase() !== key.toLowerCase()
        || target.closest?.('input, textarea, select') || target.isContentEditable) {
        return;
      }

      event.preventDefault();
      handler();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, handler]);
}
