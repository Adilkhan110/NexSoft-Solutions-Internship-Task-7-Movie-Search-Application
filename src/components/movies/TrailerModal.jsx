import React, { useEffect, useState } from 'react';
import { FaTimes, FaFilm } from 'react-icons/fa';
import { movieApi } from '../../services/api';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { useTheme } from '../../context/ThemeContext';

export function TrailerModal({ movieId, onClose }) {
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [trailerKey, setTrailerKey] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchTrailer() {
      if (!movieId) return;
      setLoading(true);
      setError(false);
      try {
        const response = await movieApi.getVideos(movieId);
        const videos = response.data?.results || [];
        // Find official trailer first
        const trailer =
          videos.find((v) => v.type === 'Trailer' && v.site === 'YouTube') ||
          videos.find((v) => v.site === 'YouTube');
        
        if (trailer) {
          setTrailerKey(trailer.key);
        } else {
          setTrailerKey(null);
        }
      } catch (err) {
        console.error('Error fetching trailer videos:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchTrailer();
  }, [movieId]);

  if (!movieId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content container */}
      <div
        className={`relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border aspect-video z-10 animate-pop-in ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/40 hover:bg-slate-950/80 text-white transition-all duration-300 border border-white/10"
          aria-label="Close trailer modal"
        >
          <FaTimes className="text-lg" />
        </button>

        {loading ? (
          <div className="w-full h-full flex items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : error || !trailerKey ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
            <FaFilm className="text-slate-500 text-5xl mb-4 animate-pulse" />
            <h3 className="text-xl font-bold mb-2">Trailer Unavailable</h3>
            <p className="text-slate-400 text-sm max-w-md">
              We couldn't find an official YouTube trailer for this movie. Please try another one.
            </p>
          </div>
        ) : (
          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
            title="Movie Trailer"
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}
export default TrailerModal;
