import { useEffect, useState } from 'react';
import Button from './ui/Button.jsx';

export default function BackToTop() {
  const [visible, setVisible] = useState(() => window.scrollY > 300);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 300);
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <Button className="back-to-top" onClick={() => window.scrollTo({ top: 0 })}>
      <span aria-hidden="true">↑</span> Back to top
    </Button>
  );
}
