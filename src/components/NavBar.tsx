import { User } from 'firebase/auth';
import { Link } from 'react-router-dom';
import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';
import DarkModeToggle from './DarkModeToggle';

type NavBarProps = {
  user: User | null;
  onSignOut: () => void;
};

export default function NavBar({ user, onSignOut }: NavBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 animate-slide-down">
      {/* Glassmorphism background */}
      <div className="absolute inset-0 border-b border-white/10 bg-white/80 backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/80" />
      
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link 
          to="/" 
          className="group flex items-center gap-3 font-bold transition-all duration-300 hover:scale-105"
        >
          <div className="rounded-lg bg-gradient-to-br from-primary to-secondary p-2 shadow-glow-sm transition-all group-hover:shadow-glow">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-xl font-bold text-transparent">
            SportShield AI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex">
          <Link
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-white/50 hover:text-primary dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-primary"
            to="/"
          >
            Home
          </Link>
          {user ? (
            <>
              <Link
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-white/50 hover:text-primary dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-primary"
                to="/upload"
              >
                Analyze
              </Link>
              <Link
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-white/50 hover:text-primary dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-primary"
                to="/dashboard"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={onSignOut}
                className="ml-2 rounded-lg bg-gradient-to-r from-danger to-red-600 px-4 py-2 text-sm font-semibold text-white shadow-glow-sm transition-all duration-300 hover:scale-105 hover:shadow-glow active:scale-95"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              className="ml-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-semibold text-white shadow-glow-sm transition-all duration-300 hover:scale-105 hover:shadow-glow active:scale-95"
              to="/auth"
            >
              Login
            </Link>
          )}
        </nav>

        {/* Mobile Menu Button & Dark Mode Toggle */}
        <div className="flex items-center gap-2">
          <DarkModeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 transition-all duration-300 hover:bg-white/50 dark:hover:bg-white/10 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-slate-700 dark:text-slate-300" />
            ) : (
              <Menu className="h-6 w-6 text-slate-700 dark:text-slate-300" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-white/80 backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/80 md:hidden animate-slide-down">
          <nav className="flex flex-col gap-2 px-4 py-4">
            <Link
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-white/50 dark:text-slate-300 dark:hover:bg-white/10"
              to="/"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            {user ? (
              <>
                <Link
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-white/50 dark:text-slate-300 dark:hover:bg-white/10"
                  to="/upload"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Analyze
                </Link>
                <Link
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-white/50 dark:text-slate-300 dark:hover:bg-white/10"
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    onSignOut();
                    setMobileMenuOpen(false);
                  }}
                  className="mt-2 rounded-lg bg-gradient-to-r from-danger to-red-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                className="mt-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                to="/auth"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
