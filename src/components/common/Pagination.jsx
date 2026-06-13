import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

export function Pagination({ currentPage, totalPages, onPageChange }) {
  const { isDark } = useTheme();
  const [jumpVal, setJumpVal] = useState('');

  if (totalPages <= 1) return null;

  const handleJumpSubmit = (e) => {
    e.preventDefault();
    const pageNum = parseInt(jumpVal, 10);
    if (pageNum >= 1 && pageNum <= totalPages) {
      onPageChange(pageNum);
      setJumpVal('');
    }
  };

  // Generate page number buttons to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);
    
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const btnBase = 'w-10 h-10 flex items-center justify-center rounded-full text-sm font-semibold transition-all duration-300';
  const activeBtn = 'bg-red-600 text-white shadow-lg shadow-red-600/35';
  const inactiveBtn = isDark
    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
    : 'bg-slate-200 text-slate-700 hover:bg-slate-300 hover:text-slate-900';

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 py-6">
      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`${btnBase} ${inactiveBtn} disabled:opacity-40 disabled:pointer-events-none`}
          aria-label="Previous page"
        >
          <FaChevronLeft />
        </button>

        {/* Start page shortcut if not in list */}
        {currentPage > 3 && totalPages > 5 && (
          <>
            <button onClick={() => onPageChange(1)} className={`${btnBase} ${inactiveBtn}`}>
              1
            </button>
            {currentPage > 4 && <span className="text-slate-500 font-bold px-1">...</span>}
          </>
        )}

        {/* Center pages */}
        {getPageNumbers().map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`${btnBase} ${currentPage === page ? activeBtn : inactiveBtn}`}
            aria-current={currentPage === page ? 'page' : undefined}
          >
            {page}
          </button>
        ))}

        {/* End page shortcut if not in list */}
        {currentPage < totalPages - 2 && totalPages > 5 && (
          <>
            {currentPage < totalPages - 3 && <span className="text-slate-500 font-bold px-1">...</span>}
            <button onClick={() => onPageChange(totalPages)} className={`${btnBase} ${inactiveBtn}`}>
              {totalPages}
            </button>
          </>
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`${btnBase} ${inactiveBtn} disabled:opacity-40 disabled:pointer-events-none`}
          aria-label="Next page"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Jump To Specific Page */}
      <form onSubmit={handleJumpSubmit} className="flex items-center gap-2">
        <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Jump to page:</span>
        <input
          type="number"
          min="1"
          max={totalPages}
          value={jumpVal}
          onChange={(e) => setJumpVal(e.target.value)}
          placeholder={`1-${totalPages}`}
          className={`w-16 px-2 py-1 text-center text-sm rounded-lg border outline-none transition-all duration-300 ${
            isDark
              ? 'bg-slate-800 border-slate-700 text-white focus:border-red-600'
              : 'bg-white border-slate-300 text-slate-800 focus:border-red-600'
          }`}
          aria-label="Jump to page number"
        />
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs px-3 py-1.5 rounded-lg font-bold transition-all duration-300 shadow"
        >
          Go
        </button>
      </form>
    </div>
  );
}
export default Pagination;
