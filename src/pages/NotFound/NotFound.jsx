import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaFilm } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

export function NotFound() {
  const { isDark } = useTheme();

  return (
    <div
      className={`min-h-[70vh] flex flex-col items-center justify-center text-center px-4 transition-colors duration-300 ${
        isDark ? 'text-slate-200' : 'text-slate-800'
      }`}
    >
      <div className="relative mb-6">
        <FaFilm className="text-9xl text-slate-700/20 animate-spin [animation-duration:12s]" />
        <span className="absolute inset-0 flex items-center justify-center text-6xl font-extrabold text-red-600 tracking-wider">
          404
        </span>
      </div>
      
      <h1 className="text-3xl font-extrabold mb-3">Lost in the Cinematic Space?</h1>
      <p className="text-slate-400 text-sm max-w-md mb-8">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>

      <Link
        to="/"
        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold px-6 py-3 rounded-full shadow-lg shadow-red-600/30 transition-all duration-300"
      >
        <FaHome />
        Return to Home
      </Link>
    </div>
  );
}
export default NotFound;
