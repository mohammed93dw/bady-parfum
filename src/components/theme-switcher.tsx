'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/providers/theme-provider';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'clair-mode' ? 'midnight-gold' : 'clair-mode');
  };

  return (
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="hover:text-accent"
      >
        {mounted && (theme === 'clair-mode' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
        <span className="sr-only">Toggle theme</span>
      </Button>
  );
}
