import { Link } from 'react-router-dom';
import { Moon, Sun, Bell, User, Menu } from 'lucide-react';
import { useSettingsStore } from '../../store/settingsStore';
import { useUserStore } from '../../store/userStore';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { useState } from 'react';

export default function Header() {
  const { preferences, toggleDarkMode } = useSettingsStore();
  const { profile } = useUserStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl">🕉️</div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-yellow-600 bg-clip-text text-transparent">
              DharmaPath
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/products"
              className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-saffron transition-colors"
            >
              Products
            </Link>
            <Link
              to="/rituals"
              className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-saffron transition-colors"
            >
              Rituals
            </Link>
            <Link
              to="/profile"
              className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-saffron transition-colors"
            >
              Profile
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            {/* Points display */}
            {profile && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 border border-gold/30">
                <span className="text-lg">⭐</span>
                <span className="font-bold text-gold text-sm">
                  {profile.punya_points}
                </span>
              </div>
            )}

            {/* Dark mode toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="hidden sm:flex"
            >
              {preferences.dark_mode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="hidden sm:flex relative">
              <Bell className="w-5 h-5" />
              {preferences.notifications_enabled && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </Button>

            {/* Profile */}
            <Link to="/profile">
              <Button variant="ghost" size="sm" className="hidden sm:flex">
                <User className="w-5 h-5" />
              </Button>
            </Link>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800">
            <nav className="flex flex-col gap-3">
              <Link
                to="/products"
                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-saffron py-2"
                onClick={() => setMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                to="/rituals"
                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-saffron py-2"
                onClick={() => setMenuOpen(false)}
              >
                Rituals
              </Link>
              <Link
                to="/profile"
                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-saffron py-2"
                onClick={() => setMenuOpen(false)}
              >
                Profile
              </Link>
              <Link
                to="/settings"
                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-saffron py-2"
                onClick={() => setMenuOpen(false)}
              >
                Settings
              </Link>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Dark Mode
                </span>
                <Button variant="ghost" size="sm" onClick={toggleDarkMode}>
                  {preferences.dark_mode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
