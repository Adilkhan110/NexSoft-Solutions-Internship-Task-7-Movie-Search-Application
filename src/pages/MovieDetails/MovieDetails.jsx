import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaStar, FaPlay, FaShareAlt, FaClock, FaCalendarAlt, FaDollarSign, FaGlobe, FaChevronLeft } from 'react-icons/fa';
import { movieApi } from '../../services/api';
import { useFavorites } from '../../context/FavoritesContext';
import { useTheme } from '../../context/ThemeContext';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorState } from '../../components/common/ErrorState';
import { TrailerModal } from '../../components/movies/TrailerModal';
import { formatRuntime, formatCurrency, formatDate } from '../../utils/helpers';

export function MovieDetails() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isDark } = useTheme();

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeTrailerId, setActiveTrailerId] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadMovieData() {
      setLoading(true);
      setError(false);
      try {
        const [detailsRes, creditsRes, similarRes] = await Promise.all([
          movieApi.getDetails(id),
          movieApi.getCredits(id),
          movieApi.getSimilar(id),
        ]);

        setMovie(detailsRes.data);
        setCast(creditsRes.data?.cast?.slice(0, 8) || []);
        setSimilar(similarRes.data?.results?.slice(0, 5) || []);
      } catch (err) {
        console.error('Failed to load movie details:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadMovieData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleShare = () => {
    const shareUrl = window.location.href;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <ErrorState
          message="Movie Details Unavailable"
          submessage="We had trouble fetching detailed info for this movie. Check your connection."
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  const backdropUrl = movieApi.getImageUrl(movie.backdrop_path, 'original');
  const posterUrl = movieApi.getImageUrl(movie.poster_path);
  const favorited = isFavorite(movie.id);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>
      
      {/* Back Button Overlay */}
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-2 z-10 relative">
        <Link
          to="/"
          className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-300 ${
            isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FaChevronLeft />
          Back to Browse
        </Link>
      </div>

      {/* Hero Backdrop Panel */}
      <div className="relative h-[40vh] md:h-[60vh] overflow-hidden">
        <img
          src={backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover object-center filter brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
      </div>

      {/* Details Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 md:-mt-48 relative pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Poster Column */}
          <div className="w-full md:w-80 flex-shrink-0">
            <div className={`rounded-2xl overflow-hidden shadow-2xl border transition-all duration-300 ${
              isDark ? 'border-slate-800' : 'border-slate-300'
            }`}>
              <img src={posterUrl} alt={movie.title} className="w-full object-cover" />
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col gap-3 mt-4">
              <button
                onClick={() => setActiveTrailerId(movie.id)}
                className="w-full bg-red-600 hover:bg-red-700 active:scale-98 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-red-600/20"
              >
                <FaPlay />
                Play Trailer
              </button>

              <div className="flex gap-3">
                <button
                  onClick={() => toggleFavorite(movie)}
                  className={`flex-1 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 border ${
                    favorited
                      ? 'bg-red-600/10 border-red-600 text-red-500 hover:bg-red-600/20'
                      : isDark
                      ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700'
                      : 'bg-slate-200 border-slate-300 text-slate-800 hover:bg-slate-300'
                  }`}
                >
                  {favorited ? <FaHeart /> : <FaRegHeart />}
                  {favorited ? 'Favorited' : 'Favorite'}
                </button>

                <button
                  onClick={handleShare}
                  className={`flex-1 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 border relative ${
                    isDark
                      ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700'
                      : 'bg-slate-200 border-slate-300 text-slate-800 hover:bg-slate-300'
                  }`}
                >
                  <FaShareAlt />
                  {copied ? 'Copied!' : 'Share'}
                </button>
              </div>
            </div>
          </div>

          {/* Info Column */}
          <div className="flex-grow flex flex-col justify-end">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
              {movie.title}
            </h1>
            
            {movie.tagline && (
              <p className={`text-lg italic font-medium mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                "{movie.tagline}"
              </p>
            )}

            {/* Quick Metadata Row */}
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold mb-6">
              <span className="flex items-center gap-1 bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full">
                <FaStar className="text-xs" />
                {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <FaClock />
                {formatRuntime(movie.runtime)}
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <FaCalendarAlt />
                {formatDate(movie.release_date)}
              </span>
              {movie.original_language && (
                <span className="flex items-center gap-1 text-slate-400 uppercase">
                  <FaGlobe />
                  {movie.original_language}
                </span>
              )}
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres?.map((g) => (
                <span
                  key={g.id}
                  className={`text-xs font-bold px-3 py-1 rounded-full border ${
                    isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-200 border-slate-300 text-slate-700'
                  }`}
                >
                  {g.name}
                </span>
              ))}
            </div>

            {/* Overview */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-3">Overview</h2>
              <p className={`leading-relaxed text-base ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {movie.overview}
              </p>
            </div>

            {/* Financial Details Grid */}
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl border mb-8 ${
              isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Budget</p>
                <p className="text-sm font-bold flex items-center mt-1">
                  <FaDollarSign className="text-green-600 text-xs" />
                  {formatCurrency(movie.budget)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Revenue</p>
                <p className="text-sm font-bold flex items-center mt-1">
                  <FaDollarSign className="text-green-600 text-xs" />
                  {formatCurrency(movie.revenue)}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Production Companies</p>
                <p className="text-sm font-semibold mt-1 line-clamp-1">
                  {movie.production_companies?.map((c) => c.name).join(', ') || 'N/A'}
                </p>
              </div>
            </div>

            {/* Cast List */}
            {cast.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Top Cast</h2>
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none">
                  {cast.map((actor) => (
                    <div
                      key={actor.id}
                      className={`flex-shrink-0 w-28 text-center p-2 rounded-xl border transition-colors ${
                        isDark ? 'bg-slate-800/20 border-slate-800' : 'bg-slate-100 border-slate-200'
                      }`}
                    >
                      <img
                        src={actor.profile_path || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop'}
                        alt={actor.name}
                        className="w-16 h-16 rounded-full object-cover mx-auto mb-2"
                      />
                      <p className="font-bold text-xs line-clamp-1">{actor.name}</p>
                      <p className="text-slate-400 text-[10px] line-clamp-1 mt-0.5">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Similar Movies */}
            {similar.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-4">You May Also Like</h2>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {similar.map((sim) => (
                    <Link
                      key={sim.id}
                      to={`/movie/${sim.id}`}
                      className={`rounded-xl overflow-hidden border transition-all duration-300 hover:scale-105 ${
                        isDark ? 'border-slate-800 hover:border-slate-600' : 'border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <img
                        src={movieApi.getImageUrl(sim.poster_path)}
                        alt={sim.title}
                        className="w-full aspect-[2/3] object-cover"
                      />
                      <div className="p-2">
                        <p className="font-bold text-xs line-clamp-1">{sim.title}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* Trailer Modal Overlay */}
      {activeTrailerId && (
        <TrailerModal movieId={activeTrailerId} onClose={() => setActiveTrailerId(null)} />
      )}

    </div>
  );
}
export default MovieDetails;
