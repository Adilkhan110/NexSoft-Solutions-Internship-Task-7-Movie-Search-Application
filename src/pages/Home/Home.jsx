import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaFire, FaChartLine, FaStar, FaSlidersH, FaHistory, FaTimes, FaSearch } from 'react-icons/fa';
import { movieApi } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useDebounce } from '../../hooks/useDebounce';
import { MovieGrid } from '../../components/movies/MovieGrid';
import { MovieFilter } from '../../components/movies/MovieFilter';
import { MovieSort } from '../../components/movies/MovieSort';
import { Pagination } from '../../components/common/Pagination';
import { SkeletonGrid } from '../../components/common/SkeletonCard';
import { ErrorState } from '../../components/common/ErrorState';
import { TrailerModal } from '../../components/movies/TrailerModal';

export function Home() {
  const { isDark } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamQuery = searchParams.get('search') || '';

  // Local Search and Debounce
  const [localSearch, setLocalSearch] = useState(searchParamQuery);
  const debouncedSearch = useDebounce(localSearch, 500);

  // Search History
  const [searchHistory, setSearchHistory] = useLocalStorage('search_history', []);

  // UI Tabs: 'trending', 'popular', 'top_rated', 'discover'
  const [activeTab, setActiveTab] = useState(searchParamQuery ? 'search' : 'trending');

  // Movie list states
  const [movies, setMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Filters & Sorting (Only applies in Discover mode)
  const [filters, setFilters] = useState({
    with_genres: '',
    primary_release_year: '',
    minRating: '',
  });
  const [sortBy, setSortBy] = useState('popularity.desc');

  // Trailer details
  const [activeTrailerId, setActiveTrailerId] = useState(null);

  // Synchronize URL query changes with local search state
  useEffect(() => {
    setLocalSearch(searchParamQuery);
    if (searchParamQuery) {
      setActiveTab('search');
    } else if (activeTab === 'search') {
      setActiveTab('trending');
    }
  }, [searchParamQuery]);

  // Handle saving search to history
  const addToHistory = useCallback((query) => {
    if (!query.trim()) return;
    setSearchHistory((prev) => {
      const clean = prev.filter((q) => q.toLowerCase() !== query.toLowerCase());
      return [query, ...clean].slice(0, 5); // limit to 5 recent queries
    });
  }, [setSearchHistory]);

  const clearHistory = () => {
    setSearchHistory([]);
  };

  const removeHistoryItem = (e, item) => {
    e.stopPropagation();
    setSearchHistory((prev) => prev.filter((q) => q !== item));
  };

  // Main Loader Effect
  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      let response;
      if (activeTab === 'search') {
        if (!debouncedSearch.trim()) {
          setMovies([]);
          setTotalPages(1);
          setLoading(false);
          return;
        }
        response = await movieApi.searchMovies(debouncedSearch, currentPage);
        addToHistory(debouncedSearch);
      } else if (activeTab === 'trending') {
        response = await movieApi.getTrending(currentPage);
      } else if (activeTab === 'popular') {
        response = await movieApi.getPopular(currentPage);
      } else if (activeTab === 'top_rated') {
        response = await movieApi.getTopRated(currentPage);
      } else if (activeTab === 'discover') {
        response = await movieApi.discoverMovies({ ...filters, sort_by: sortBy }, currentPage);
      }

      if (response && response.data) {
        setMovies(response.data.results || []);
        setTotalPages(response.data.total_pages || 1);
      }
    } catch (err) {
      console.error('Failed to load movies:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [activeTab, debouncedSearch, currentPage, filters, sortBy, addToHistory]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // Adjust URL search parameters when debounced input changes
  useEffect(() => {
    if (debouncedSearch) {
      setSearchParams({ search: debouncedSearch });
    } else {
      searchParams.delete('search');
      setSearchParams(searchParams);
    }
    setCurrentPage(1); // Reset page on query change
  }, [debouncedSearch]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setLocalSearch(''); // clear search when clicking other tabs
    setCurrentPage(1);
  };

  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tabClass = (tab) => {
    const isSelected = activeTab === tab;
    return `flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
      isSelected
        ? 'bg-red-600 text-white shadow-lg shadow-red-600/35 scale-105'
        : isDark
        ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
        : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
    }`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[80vh]">
      
      {/* Search Bar & History */}
      <div className="max-w-xl mx-auto mb-8 flex flex-col gap-2">
        <form onSubmit={(e) => e.preventDefault()} className="relative">
          <input
            type="text"
            placeholder="Search for movies..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className={`w-full pl-12 pr-10 py-3 rounded-full text-base outline-none border transition-all duration-300 shadow ${
              isDark
                ? 'bg-slate-900 border-slate-800 text-white focus:border-red-600 focus:bg-slate-950/80'
                : 'bg-white border-slate-300 text-slate-800 focus:border-red-600'
            }`}
            aria-label="Home page search box"
          />
          <FaSearch className="absolute left-4.5 top-4.5 text-slate-400 text-lg" />
          
          {localSearch && (
            <button
              type="button"
              onClick={() => setLocalSearch('')}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-200"
              aria-label="Clear search input"
            >
              <FaTimes />
            </button>
          )}
        </form>

        {/* Search History Row */}
        {searchHistory.length > 0 && !localSearch && (
          <div className="flex flex-wrap items-center gap-2 mt-2 px-2">
            <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
              <FaHistory />
              Recent:
            </span>
            {searchHistory.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setLocalSearch(item)}
                className={`text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 transition-colors ${
                  isDark ? 'bg-slate-850 hover:bg-slate-800 text-slate-300' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                }`}
              >
                {item}
                <FaTimes
                  onClick={(e) => removeHistoryItem(e, item)}
                  className="hover:text-red-500 text-[10px]"
                />
              </button>
            ))}
            <button
              onClick={clearHistory}
              className="text-[10px] font-bold text-red-500 hover:underline ml-auto"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Navigation Categories Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        <button onClick={() => handleTabChange('trending')} className={tabClass('trending')}>
          <FaFire />
          Trending
        </button>
        <button onClick={() => handleTabChange('popular')} className={tabClass('popular')}>
          <FaChartLine />
          Popular
        </button>
        <button onClick={() => handleTabChange('top_rated')} className={tabClass('top_rated')}>
          <FaStar />
          Top Rated
        </button>
        <button onClick={() => handleTabChange('discover')} className={tabClass('discover')}>
          <FaSlidersH />
          Discover
        </button>
      </div>

      {/* Advanced Filters & Sorting (Only visible on Discover Tab) */}
      {activeTab === 'discover' && (
        <div className={`p-6 rounded-2xl border mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 ${
          isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <MovieFilter filters={filters} onFilterChange={(newFilters) => { setFilters(newFilters); setCurrentPage(1); }} />
          <MovieSort sortBy={sortBy} onSortChange={(newSort) => { setSortBy(newSort); setCurrentPage(1); }} />
        </div>
      )}

      {/* Main Movie Output Display */}
      {error ? (
        <ErrorState
          message="Server Error"
          submessage="Something went wrong. Please check your internet connection or try again later."
          onRetry={fetchMovies}
        />
      ) : loading ? (
        <SkeletonGrid count={10} />
      ) : (
        <>
          <MovieGrid
            movies={movies}
            onTrailerClick={(id) => setActiveTrailerId(id)}
            noResultsMessage={
              activeTab === 'search'
                ? 'No movies found. Try searching for another title.'
                : 'No movies match the selected filters.'
            }
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}

      {/* Trailer Modal Overlay */}
      {activeTrailerId && (
        <TrailerModal movieId={activeTrailerId} onClose={() => setActiveTrailerId(null)} />
      )}

    </div>
  );
}
export default Home;
