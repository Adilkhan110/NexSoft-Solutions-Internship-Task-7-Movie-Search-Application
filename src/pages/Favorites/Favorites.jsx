import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaArrowLeft } from 'react-icons/fa';
import { useFavorites } from '../../context/FavoritesContext';
import { useTheme } from '../../context/ThemeContext';
import { MovieGrid } from '../../components/movies/MovieGrid';
import { TrailerModal } from '../../components/movies/TrailerModal';

export function Favorites() {
  const { favorites } = useFavorites();
  const { isDark } = useTheme();
  const [activeTrailerId, setActiveTrailerId] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[75vh]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6 mb-8 border-slate-800">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <FaHeart className="text-red-600 animate-pulse text-2xl" />
            Your Favorites
          </h1>
          <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Movies you have saved to watch later.
          </p>
        </div>

        <Link
          to="/"
          className={`flex items-center gap-2 text-sm font-semibold transition-colors duration-300 ${
            isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FaArrowLeft />
          Back to Browse
        </Link>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/10 text-red-500 mb-4">
            <FaHeart className="text-3xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">No Favorites Saved</h3>
          <p className={`text-sm max-w-sm mx-auto mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Discover new movies on the homepage and click the heart icon to save them to your list.
          </p>
          <Link
            to="/"
            className="bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold px-6 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-red-600/20"
          >
            Browse Movies
          </Link>
        </div>
      ) : (
        <MovieGrid
          movies={favorites}
          onTrailerClick={(id) => setActiveTrailerId(id)}
          noResultsMessage="No favorites found."
        />
      )}

      {/* Trailer Modal Overlay */}
      {activeTrailerId && (
        <TrailerModal movieId={activeTrailerId} onClose={() => setActiveTrailerId(null)} />
      )}
    </div>
  );
}
export default Favorites;
