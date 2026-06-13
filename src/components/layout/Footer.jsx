import React from 'react';
import { Link } from 'react-router-dom';
import { FaFilm, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

export function Footer() {
  const { isDark } = useTheme();

  return (
    <footer
      className={`border-t transition-colors duration-300 py-8 px-4 ${
        isDark ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <FaFilm className="text-red-600 text-2xl" />
          <span className="font-extrabold text-xl tracking-wider bg-gradient-to-r from-red-600 to-amber-500 bg-clip-text text-transparent">
            CineBrowse
          </span>
        </div>

        {/* Copy */}
        <div className="text-sm text-center">
          <p>&copy; {new Date().getFullYear()} CineBrowse. All rights reserved.</p>
          <p className="text-xs mt-1">
            Data provided by TMDB API. Built with React, Vite, and Tailwind CSS.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 transition-colors duration-300 text-lg"
            aria-label="GitHub Profile"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 transition-colors duration-300 text-lg"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 transition-colors duration-300 text-lg"
            aria-label="Twitter Profile"
          >
            <FaTwitter />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
