import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      title={isDark ? 'Switch to Warm Beige Light Mode' : 'Switch to Deep Forest Dark Mode'}
      className={`inline-flex items-center justify-center w-9 h-9 rounded bg-warm-beige/80 dark:bg-deep-forest/70 border border-muted-beige/60 dark:border-white/15 text-dark-text dark:text-cream hover:opacity-90 transition-opacity duration-state-change ${className}`}
    >
      <Moon className="w-4 h-4 dark:hidden" aria-hidden="true" />
      <Sun className="w-4 h-4 hidden dark:block" aria-hidden="true" />
    </button>
  );
}
