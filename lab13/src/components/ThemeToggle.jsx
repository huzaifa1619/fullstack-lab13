import { useTheme } from '../context/themeContext.js';
import Button from './ui/Button.jsx';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button variant="secondary" size="sm" onClick={toggleTheme} aria-pressed={theme === 'dark'}>
      Dark mode
    </Button>
  );
}
