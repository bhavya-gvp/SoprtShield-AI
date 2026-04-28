import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = saved ? JSON.parse(saved) : prefersDark;

    setIsDark(shouldBeDark);
    applyDarkMode(shouldBeDark);
  }, []);

  const applyDarkMode = (isDark: boolean) => {
    // Apply to html element for Tailwind
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Apply to body for background with smooth transition
    document.body.style.transition = 'background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    if (isDark) {
      document.body.style.backgroundColor = '#0f172a'; // dark-bg
    } else {
      document.body.style.backgroundColor = '#f8fafc'; // light-bg
    }
  };

  const toggleDarkMode = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    applyDarkMode(newDark);
    localStorage.setItem('darkMode', JSON.stringify(newDark));
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggleDarkMode}
      className="relative rounded-lg bg-white/80 p-2.5 shadow-soft backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:shadow-glow-sm dark:bg-slate-800/80 active:scale-95"
      aria-label="Toggle dark mode"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <Sun className="h-5 w-5 animate-spin duration-300 text-yellow-400" style={{ animationDuration: '0.3s' }} />
      ) : (
        <Moon className="h-5 w-5 animate-spin duration-300 text-slate-700" style={{ animationDuration: '0.3s' }} />
      )}
    </button>
  );
}