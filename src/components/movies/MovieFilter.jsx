import React, { useEffect, useState } from 'react';
import { movieApi } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';

export function MovieFilter({ filters, onFilterChange }) {
  const { isDark } = useTheme();
  const [genres, setGenres] = useState([]);
  
  // Year options: past 30 years
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 35 }, (_, i) => currentYear - i);

  useEffect(() => {
    async function loadGenres() {
      try {
        const response = await movieApi.getGenres();
        if (response.data && response.data.genres) {
          setGenres(response.data.genres);
        }
      } catch (err) {
        console.error('Failed to load genres:', err);
      }
    }
    loadGenres();
  }, []);

  const handleSelectChange = (key, value) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  const selectClass = `w-full sm:w-48 px-4 py-2 rounded-xl text-sm font-medium border outline-none cursor-pointer transition-all duration-300 ${
    isDark
      ? 'bg-slate-800 border-slate-700 text-slate-200 focus:border-red-600'
      : 'bg-white border-slate-300 text-slate-800 focus:border-red-600'
  }`;

  return (
    <div className="flex flex-wrap items-center gap-4 py-4">
      {/* Genre Filter */}
      <div className="flex flex-col gap-1.5 w-full sm:w-auto">
        <label htmlFor="genre-select" className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          Genre
        </label>
        <select
          id="genre-select"
          value={filters.with_genres || ''}
          onChange={(e) => handleSelectChange('with_genres', e.target.value)}
          className={selectClass}
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>

      {/* Year Filter */}
      <div className="flex flex-col gap-1.5 w-full sm:w-auto">
        <label htmlFor="year-select" className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          Year
        </label>
        <select
          id="year-select"
          value={filters.primary_release_year || ''}
          onChange={(e) => handleSelectChange('primary_release_year', e.target.value)}
          className={selectClass}
        >
          <option value="">All Years</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Rating Filter */}
      <div className="flex flex-col gap-1.5 w-full sm:w-auto">
        <label htmlFor="rating-select" className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          Minimum Rating
        </label>
        <select
          id="rating-select"
          value={filters.minRating || ''}
          onChange={(e) => handleSelectChange('minRating', e.target.value)}
          className={selectClass}
        >
          <option value="">Any Rating</option>
          <option value="8">8+ Superb</option>
          <option value="7">7+ Good</option>
          <option value="6">6+ Above Average</option>
          <option value="5">5+ Average</option>
        </select>
      </div>
    </div>
  );
}
export default MovieFilter;
