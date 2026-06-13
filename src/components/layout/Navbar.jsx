import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaFilm, FaHeart, FaSun, FaMoon, FaBars, FaTimes, FaSearch } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { useFavorites } from '../../context/FavoritesContext';

export function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const [isOpen, setIsOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/?search=${encodeURIComponent(searchVal.trim())}`);
      setSearchVal('');
      setIsOpen(false);
    }
  };

  const activeStyle = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
      isActive
        ? 'text-brand-primary border-b-2 border-brand-primary'
        : 'text-slate-300 hover:text-white dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-800/20'
    }`;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isDark ? 'glass-nav text-white' : 'glass-nav-light text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <FaFilm className="text-red-600 text-3xl group-hover:scale-110 transition-transform duration-300" />
              <span className="font-extrabold text-2xl tracking-wider bg-gradient-to-r from-red-600 to-amber-500 bg-clip-text text-transparent">
                CineBrowse
              </span>
            </Link>
          </div>

          {/* Desktop Search & Nav */}
          <div className="hidden md:flex items-center gap-6">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className={`w-64 pl-10 pr-4 py-1.5 rounded-full text-sm outline-none border transition-all duration-300 focus:w-80 ${
                  isDark
                    ? 'bg-slate-900/60 border-slate-700 text-white focus:border-red-600'
                    : 'bg-white border-slate-300 text-slate-800 focus:border-red-600'
                }`}
                aria-label="Search movies"
              />
              <FaSearch className="absolute left-3.5 top-2.5 text-slate-400 text-sm" />
            </form>

            <div className="flex items-center gap-4">
              <NavLink to="/" className={activeStyle}>
                Home
              </NavLink>
              <NavLink to="/favorites" className={activeStyle}>
                <span className="flex items-center gap-1.5">
                  Favorites
                  <span className="bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full font-bold">
                    {favorites.length}
                  </span>
                </span>
              </NavLink>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors duration-300 ${
                isDark ? 'text-yellow-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-200'
              }`}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <FaSun className="text-xl" /> : <FaMoon className="text-xl" />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-3">
            {/* Theme Toggle Mobile */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors duration-300 ${
                isDark ? 'text-yellow-400' : 'text-slate-600'
              }`}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <FaSun className="text-lg" /> : <FaMoon className="text-lg" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${
                isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
              aria-expanded={isOpen}
              aria-label="Toggle main menu"
            >
              {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`md:hidden px-4 pt-2 pb-4 border-t ${
          isDark ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'
        } animate-fade-in`}>
          <form onSubmit={handleSearchSubmit} className="relative mb-4">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-full text-sm outline-none border transition-all duration-300 ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-white focus:border-red-600'
                  : 'bg-slate-100 border-slate-300 text-slate-800 focus:border-red-600'
              }`}
              aria-label="Search movies mobile"
            />
            <FaSearch className="absolute left-3.5 top-3 text-slate-400 text-sm" />
          </form>

          <div className="flex flex-col gap-2">
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-semibold ${
                  isActive
                    ? 'text-red-500 bg-slate-800/10'
                    : 'text-slate-400 hover:text-white'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/favorites"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-semibold ${
                  isActive
                    ? 'text-red-500 bg-slate-800/10'
                    : 'text-slate-400 hover:text-white'
                }`
              }
            >
              <span className="flex items-center justify-between">
                Favorites
                <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                  {favorites.length}
                </span>
              </span>
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
export default Navbar;
