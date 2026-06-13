import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaStar, FaPlay } from 'react-icons/fa';
import { useFavorites } from '../../context/FavoritesContext';
import { useTheme } from '../../context/ThemeContext';
import { movieApi } from '../../services/api';

export function MovieCard({ movie, onTrailerClick }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isDark } = useTheme();
  
  const favorited = isFavorite(movie.id);
  const posterUrl = movieApi.getImageUrl(movie.poster_path);
  const year = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  // Get color for rating badge
  const getRatingColor = (score) => {
    if (score === 'N/A') return 'bg-slate-500';
    const num = parseFloat(score);
    if (num >= 7.5) return 'bg-green-600 text-white';
    if (num >= 5.5) return 'bg-yellow-500 text-slate-950';
    return 'bg-red-600 text-white';
  };

  return (
    <div
      className={`group relative rounded-2xl overflow-hidden shadow-lg border h-[400px] flex flex-col transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${
        isDark
          ? 'bg-slate-800/40 border-slate-700/50 hover:border-slate-500'
          : 'bg-white border-slate-200 hover:border-slate-400'
      }`}
    >
      {/* Poster Image / Backdrop overlay on hover */}
      <div className="relative w-full aspect-[2/3] overflow-hidden bg-slate-950">
        <img
          src={posterUrl}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <div className="flex gap-2 mb-3">
            <Link
              to={`/movie/${movie.id}`}
              className="flex-1 bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold py-2 px-3 rounded-full flex items-center justify-center gap-1.5 transition-colors duration-300 shadow"
            >
              Details
            </Link>
            
            {onTrailerClick && (
              <button
                onClick={() => onTrailerClick(movie.id)}
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 px-3 rounded-full flex items-center justify-center gap-1.5 transition-colors duration-300 shadow"
                aria-label={`Play trailer for ${movie.title}`}
              >
                <FaPlay className="text-[10px]" />
                Trailer
              </button>
            )}
          </div>
          <p className="text-slate-300 text-xs line-clamp-3 leading-relaxed">
            {movie.overview}
          </p>
        </div>

        {/* Floating elements */}
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={() => toggleFavorite(movie)}
            className="w-8 h-8 rounded-full bg-slate-900/60 backdrop-blur-md flex items-center justify-center text-white hover:bg-red-600 hover:scale-110 active:scale-95 transition-all duration-300 border border-white/10"
            aria-label={favorited ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
          >
            {favorited ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
          </button>
        </div>

        {/* Rating Floating Badge */}
        <div className="absolute top-3 left-3 z-10">
          <span className={`flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-md border border-white/5 ${getRatingColor(rating)}`}>
            <FaStar className="text-[10px]" />
            {rating}
          </span>
        </div>
      </div>

      {/* Movie Details (Title & Year) */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <Link
            to={`/movie/${movie.id}`}
            className={`font-bold text-sm line-clamp-1 hover:text-red-500 transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {movie.title}
          </Link>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{year}</p>
        </div>
      </div>
    </div>
  );
}
export default MovieCard;
