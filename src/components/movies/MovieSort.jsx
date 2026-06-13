import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export function MovieSort({ sortBy, onSortChange }) {
  const { isDark } = useTheme();

  const selectClass = `w-full sm:w-48 px-4 py-2 rounded-xl text-sm font-medium border outline-none cursor-pointer transition-all duration-300 ${
    isDark
      ? 'bg-slate-800 border-slate-700 text-slate-200 focus:border-red-600'
      : 'bg-white border-slate-300 text-slate-800 focus:border-red-600'
  }`;

  return (
    <div className="flex flex-col gap-1.5 w-full sm:w-auto py-4">
      <label htmlFor="sort-select" className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
        Sort By
      </label>
      <select
        id="sort-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className={selectClass}
      >
        <option value="popularity.desc">Most Popular</option>
        <option value="vote_average.desc">Highest Rated</option>
        <option value="primary_release_date.desc">Newest Release</option>
        <option value="primary_release_date.asc">Oldest Release</option>
        <option value="title.asc">Alphabetical</option>
      </select>
    </div>
  );
}
export default MovieSort;
