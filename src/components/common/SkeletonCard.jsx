import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export function SkeletonCard() {
  const { isDark } = useTheme();

  return (
    <div
      className={`rounded-2xl overflow-hidden shadow-lg border h-[380px] flex flex-col transition-all duration-300 ${
        isDark ? 'bg-slate-800/40 border-slate-700/50' : 'bg-slate-200/50 border-slate-300/60'
      }`}
    >
      {/* Poster shimmer */}
      <div className={`w-full aspect-[2/3] animate-pulse ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`} />

      {/* Details shimmer */}
      <div className="p-4 flex-1 flex flex-col gap-3 justify-between">
        <div>
          {/* Title bar */}
          <div className={`h-4 rounded-md w-3/4 animate-pulse mb-2 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`} />
          {/* Genre tag */}
          <div className={`h-3 rounded-md w-1/3 animate-pulse ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`} />
        </div>

        <div className="flex justify-between items-center">
          {/* Date */}
          <div className={`h-3 rounded-md w-1/4 animate-pulse ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`} />
          {/* Rating circle */}
          <div className={`w-8 h-8 rounded-full animate-pulse ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`} />
        </div>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} />
      ))}
    </div>
  );
}

export default SkeletonCard;
