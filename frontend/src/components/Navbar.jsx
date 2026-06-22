import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from './Toast';
import {
  FiCoffee,
  FiHeart,
  FiUser,
  FiLogIn,
  FiUserPlus,
  FiLogOut,
  FiMenu,
  FiX,
  FiSun,
  FiMoon
} from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );

  // Sync dark mode class with state
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    showToast(`${!isDarkMode ? 'Dark' : 'Light'} Mode enabled`, 'success');
  };

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'success');
    navigate('/login');
    setIsOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
      isActive
        ? 'bg-coffee-700 text-white shadow-md shadow-coffee-700/20'
        : 'text-dark-300 dark:text-coffee-200 hover:bg-coffee-100 dark:hover:bg-dark-400 hover:text-coffee-800 dark:hover:text-white'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all duration-300 ${
      isActive
        ? 'bg-coffee-700 text-white'
        : 'text-dark-300 dark:text-coffee-200 hover:bg-coffee-100 dark:hover:bg-dark-400 hover:text-coffee-800 dark:hover:text-white'
    }`;

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/20 dark:border-white/5 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-coffee-700 dark:bg-coffee-600 flex items-center justify-center text-white shadow-md shadow-coffee-700/30 group-hover:scale-105 transition-transform duration-300">
              <FiCoffee className="text-xl" />
            </div>
            <span className="font-heading font-extrabold text-xl tracking-tight bg-gradient-to-r from-coffee-800 to-coffee-600 dark:from-coffee-100 dark:to-coffee-300 bg-clip-text text-transparent">
              CafeFinder
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>

            {isAuthenticated ? (
              <>
                <NavLink to="/favorites" className={linkClass}>
                  <FiHeart className="text-base" />
                  Favorites
                </NavLink>
                <NavLink to="/profile" className={linkClass}>
                  <FiUser className="text-base" />
                  Profile
                </NavLink>
                
                <div className="h-6 w-[1px] bg-coffee-200 dark:bg-dark-300 mx-2"></div>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all duration-300"
                >
                  <FiLogOut className="text-base" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <div className="h-6 w-[1px] bg-coffee-200 dark:bg-dark-300 mx-2"></div>
                <NavLink to="/login" className={linkClass}>
                  <FiLogIn className="text-base" />
                  Login
                </NavLink>
                <NavLink to="/register" className={linkClass}>
                  <FiUserPlus className="text-base" />
                  Register
                </NavLink>
              </>
            )}

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="ml-2 w-10 h-10 rounded-xl border border-coffee-200 dark:border-dark-300 flex items-center justify-center text-dark-300 dark:text-coffee-200 hover:bg-coffee-100 dark:hover:bg-dark-400 transition-colors duration-300"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <FiSun className="text-lg text-amber-400" /> : <FiMoon className="text-lg" />}
            </button>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="md:hidden flex items-center gap-2">
            {/* Dark Mode Toggle for Mobile */}
            <button
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-xl border border-coffee-200 dark:border-dark-300 flex items-center justify-center text-dark-300 dark:text-coffee-200 hover:bg-coffee-100 dark:hover:bg-dark-400 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <FiSun className="text-lg text-amber-400" /> : <FiMoon className="text-lg" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-xl border border-coffee-200 dark:border-dark-300 flex items-center justify-center text-dark-300 dark:text-coffee-200 hover:bg-coffee-100 dark:hover:bg-dark-400 transition-colors"
            >
              {isOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="md:hidden border-t border-coffee-100 dark:border-dark-400 bg-coffee-50/95 dark:bg-dark-900/95 backdrop-blur-lg animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <NavLink to="/" onClick={() => setIsOpen(false)} className={mobileLinkClass}>
              Home
            </NavLink>

            {isAuthenticated ? (
              <>
                <NavLink to="/favorites" onClick={() => setIsOpen(false)} className={mobileLinkClass}>
                  <FiHeart className="text-base" />
                  Favorites
                </NavLink>
                <NavLink to="/profile" onClick={() => setIsOpen(false)} className={mobileLinkClass}>
                  <FiUser className="text-base" />
                  Profile
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-base font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all duration-300 text-left"
                >
                  <FiLogOut className="text-base" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <div className="h-[1px] bg-coffee-100 dark:bg-dark-400 my-2 mx-4"></div>
                <NavLink to="/login" onClick={() => setIsOpen(false)} className={mobileLinkClass}>
                  <FiLogIn className="text-base" />
                  Login
                </NavLink>
                <NavLink to="/register" onClick={() => setIsOpen(false)} className={mobileLinkClass}>
                  <FiUserPlus className="text-base" />
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
