import React from 'react';
import { MovieCard } from './MovieCard';
import { useTheme } from '../../context/ThemeContext';

export function MovieGrid({ movies, onTrailerClick, noResultsMessage = 'No movies found.' }) {
  const { isDark } = useTheme();

  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <p className={`text-lg font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {noResultsMessage}
        </p>
        <p className={`text-sm mt-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          Try adjusting your filters or search query.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 animate-fade-in">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onTrailerClick={onTrailerClick} />
      ))}
    </div>
  );
}
export default MovieGrid;
