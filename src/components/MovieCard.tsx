import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Movie } from '../types';
import { Play, Plus, Check, Heart, Star, Info, Film } from 'lucide-react';
import { getSafeImageUrl } from '../utils/imageUtils';

interface MovieCardProps {
  movie: Movie;
  className?: string;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, className = '' }) => {
  const { 
    setSelectedMovie, 
    setSelectedTrailerUrl, 
    watchlist, 
    toggleWatchlist,
    favorites,
    toggleFavorite,
    userRatings,
    setHoveredBackdrop
  } = useApp();

  const [imgError, setImgError] = useState(false);
  const isWatchlisted = watchlist.includes(movie.id);
  const isFavorite = favorites.includes(movie.id);
  const customRating = userRatings[movie.id];
  const posterUrl = getSafeImageUrl(movie.poster);

  return (
    <div
      onMouseEnter={() => setHoveredBackdrop(movie.backdrop)}
      onMouseLeave={() => setHoveredBackdrop(null)}
      className={`group relative rounded-2xl overflow-hidden bg-cinematic-900 border border-white/10 hover:border-gold-500/50 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 hover:scale-[1.03] cursor-pointer ${className}`}
    >
      {/* Poster Image or Fallback */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-cinematic-950">
        {!imgError ? (
          <img
            src={posterUrl}
            alt={movie.title}
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-cinematic-900 to-cinematic-950">
            <Film className="w-10 h-10 text-gold-500/60 mb-2" />
            <span className="font-display font-bold text-sm text-white">{movie.title}</span>
            <span className="text-xs text-cinematic-400 mt-1">{movie.year}</span>
          </div>
        )}

        {/* Rating Badge Top Left */}
        <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 bg-cinematic-950/85 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 text-xs font-bold text-gold-400">
          <Star className="w-3 h-3 fill-gold-400 text-gold-400" />
          <span>{customRating ? customRating : movie.rating}</span>
        </div>

        {/* Favorite Heart Top Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(movie.id);
          }}
          className={`absolute top-2.5 right-2.5 z-10 p-2 rounded-full backdrop-blur-md border transition-all ${
            isFavorite
              ? 'bg-rose-500/20 border-rose-500/40 text-rose-500'
              : 'bg-cinematic-950/60 border-white/10 text-white/70 hover:text-white hover:bg-cinematic-950/80'
          }`}
          title={isFavorite ? 'Remove Favorite' : 'Add to Favorites'}
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Hover Overlay with Metadata & Quick Actions */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-cinematic-950 via-cinematic-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
          
          <div className="space-y-1.5 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
            {/* Quick Genres */}
            <div className="flex flex-wrap gap-1">
              {movie.genres.slice(0, 2).map(g => (
                <span key={g} className="text-[10px] uppercase font-bold text-gold-400 tracking-wider">
                  {g}
                </span>
              ))}
            </div>

            <h3 className="font-display font-bold text-base text-white leading-tight line-clamp-1">
              {movie.title}
            </h3>

            <p className="text-xs text-cinematic-300 line-clamp-2 font-normal">
              {movie.description}
            </p>

            {/* Quick Actions Row */}
            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTrailerUrl(movie.trailer);
                }}
                className="flex-1 py-2 px-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-cinematic-950 font-bold text-xs flex items-center justify-center gap-1 shadow-glow-gold"
              >
                <Play className="w-3.5 h-3.5 fill-cinematic-950" />
                <span>Trailer</span>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWatchlist(movie.id);
                }}
                className={`p-2 rounded-lg border transition-all ${
                  isWatchlisted
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
                }`}
                title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
              >
                {isWatchlisted ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedMovie(movie);
                }}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-white"
                title="View Full Details"
              >
                <Info className="w-4 h-4 text-cinematic-300" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Card Footer Text */}
      <div className="p-3 bg-cinematic-900/90 flex flex-col justify-between">
        <h4 className="font-semibold text-xs text-white truncate group-hover:text-gold-400 transition-colors">
          {movie.title}
        </h4>
        <div className="flex items-center justify-between text-[11px] text-cinematic-400 mt-1">
          <span>{movie.year}</span>
          <span>{movie.runtime} min</span>
        </div>
      </div>
    </div>
  );
};
