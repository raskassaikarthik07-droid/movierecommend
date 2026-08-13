import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Play, 
  Plus, 
  Check, 
  Heart, 
  Star, 
  Share2, 
  Columns3, 
  Clock, 
  Award, 
  Globe, 
  UserCheck, 
  Film 
} from 'lucide-react';
import { MovieCard } from './MovieCard';
import { getSafeImageUrl } from '../utils/imageUtils';

export const MovieDetailsModal: React.FC = () => {
  const { 
    selectedMovie, 
    setSelectedMovie, 
    setSelectedTrailerUrl,
    watchlist,
    toggleWatchlist,
    favorites,
    toggleFavorite,
    watched,
    toggleWatched,
    userRatings,
    rateMovie,
    addToCompare,
    compareMovieIds,
    movies,
    addToast
  } = useApp();

  if (!selectedMovie) return null;

  const isWatchlisted = watchlist.includes(selectedMovie.id);
  const isFavorite = favorites.includes(selectedMovie.id);
  const isWatched = watched.includes(selectedMovie.id);
  const isComparing = compareMovieIds.includes(selectedMovie.id);
  const currentRating = userRatings[selectedMovie.id] || 0;

  // Recommendations: Movies sharing genres
  const recommendedMovies = movies
    .filter(m => m.id !== selectedMovie.id && m.genres.some(g => selectedMovie.genres.includes(g)))
    .slice(0, 4);

  const handleShare = async () => {
    const shareData = {
      title: `${selectedMovie.title} — CineVault`,
      text: `Check out ${selectedMovie.title} (${selectedMovie.year}) on CineVault!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {}
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast('✓ Movie link copied to clipboard', 'info');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-8 bg-cinematic-950/85 backdrop-blur-2xl overflow-y-auto animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-cinematic-900 border border-white/15 rounded-3xl overflow-hidden shadow-2xl my-auto max-h-[90vh] overflow-y-auto glass-panel animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Header Backdrop Banner */}
        <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden bg-cinematic-950">
          <img
            src={getSafeImageUrl(selectedMovie.backdrop)}
            alt={selectedMovie.title}
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80';
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cinematic-900 via-cinematic-900/50 to-transparent" />
          <div className="absolute inset-0 cinematic-vignette opacity-70" />

          {/* Close Button */}
          <button
            onClick={() => setSelectedMovie(null)}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-cinematic-950/60 hover:bg-cinematic-950 text-white backdrop-blur-md border border-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Banner Overlaid Quick Info */}
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-gold-500 text-cinematic-950 font-bold text-xs">
                  ★ {selectedMovie.rating}
                </span>
                <span className="text-xs font-semibold text-cinematic-300">
                  {selectedMovie.year} · {selectedMovie.runtime} min
                </span>
              </div>
              <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight drop-shadow-lg">
                {selectedMovie.title}
              </h1>
              {selectedMovie.tagline && (
                <p className="text-cinematic-300 italic text-sm mt-1">"{selectedMovie.tagline}"</p>
              )}
            </div>

            <button
              onClick={() => setSelectedTrailerUrl(selectedMovie.trailer)}
              className="hidden sm:flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-cinematic-950 font-bold text-xs md:text-sm shadow-glow-gold"
            >
              <Play className="w-4 h-4 fill-cinematic-950" />
              <span>Trailer</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Watchlist Button */}
              <button
                onClick={() => toggleWatchlist(selectedMovie.id)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm flex items-center gap-2 border transition-all ${
                  isWatchlisted
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
                }`}
              >
                {isWatchlisted ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{isWatchlisted ? 'In Watchlist' : 'Add Watchlist'}</span>
              </button>

              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(selectedMovie.id)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm flex items-center gap-2 border transition-all ${
                  isFavorite
                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-500'
                    : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
                <span>{isFavorite ? 'Favorited' : 'Favorite'}</span>
              </button>

              {/* Watched Button */}
              <button
                onClick={() => toggleWatched(selectedMovie.id)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm flex items-center gap-2 border transition-all ${
                  isWatched
                    ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400'
                    : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>{isWatched ? 'Watched ✓' : 'Mark Watched'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {/* Compare Button */}
              <button
                onClick={() => addToCompare(selectedMovie.id)}
                disabled={isComparing}
                className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isComparing ? 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10' : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
                }`}
                title="Add to Movie Comparison"
              >
                <Columns3 className="w-4 h-4" />
                <span>{isComparing ? 'Comparing' : 'Compare'}</span>
              </button>

              {/* Share Button */}
              <button
                onClick={handleShare}
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white"
                title="Share Movie"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Genres & Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="text-xs uppercase font-bold text-gold-500 tracking-wider mb-2">
                  Overview
                </h3>
                <p className="text-cinematic-200 leading-relaxed text-sm md:text-base font-normal">
                  {selectedMovie.description}
                </p>
              </div>

              {/* Cast & Director */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-cinematic-400 block mb-1">Director</span>
                  <span className="text-sm font-bold text-white">{selectedMovie.director}</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-cinematic-400 block mb-1">Cast</span>
                  <span className="text-xs font-semibold text-white line-clamp-2">{selectedMovie.cast.join(', ')}</span>
                </div>
              </div>

              {/* Interactive Rating Box */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-gold-500/10 to-amber-500/10 border border-gold-500/30 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white">Your Personal Rating</h4>
                  <p className="text-xs text-cinematic-400">Rate this movie out of 10 stars</p>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(star => (
                    <button
                      key={star}
                      onClick={() => rateMovie(selectedMovie.id, star)}
                      className="p-1 hover:scale-125 transition-transform"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= currentRating
                            ? 'fill-gold-400 text-gold-400'
                            : 'text-cinematic-600 hover:text-gold-400'
                        }`}
                      />
                    </button>
                  ))}
                  {currentRating > 0 && (
                    <span className="ml-2 font-bold text-sm text-gold-400">{currentRating}/10</span>
                  )}
                </div>
              </div>
            </div>

            {/* Side Metadata Column */}
            <div className="space-y-4 text-xs">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h4 className="font-bold text-white uppercase text-[11px] tracking-wider border-b border-white/10 pb-2">
                  Movie Metadata
                </h4>
                
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-cinematic-400">Release Date</span>
                  <span className="font-semibold text-white">{selectedMovie.releaseDate}</span>
                </div>

                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-cinematic-400">Language</span>
                  <span className="font-semibold text-white">{selectedMovie.language}</span>
                </div>

                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-cinematic-400">Country</span>
                  <span className="font-semibold text-white">{selectedMovie.country}</span>
                </div>

                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-cinematic-400">Popularity Score</span>
                  <span className="font-semibold text-gold-400">{selectedMovie.popularity}</span>
                </div>

                {selectedMovie.awards && (
                  <div className="pt-2">
                    <span className="text-cinematic-400 block mb-1 flex items-center gap-1 text-gold-400 font-semibold">
                      <Award className="w-3.5 h-3.5" /> Awards & Acclaim
                    </span>
                    <span className="text-cinematic-300 italic">{selectedMovie.awards}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* You Might Also Like */}
          {recommendedMovies.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-white/10">
              <h3 className="font-display font-bold text-lg text-white">You Might Also Like</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {recommendedMovies.map(movie => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
