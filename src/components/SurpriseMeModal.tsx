import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Movie } from '../types';
import { Sparkles, Play, Plus, Check, Star, RefreshCw, X, Film } from 'lucide-react';
import { getSafeImageUrl } from '../utils/imageUtils';

export const SurpriseMeModal: React.FC = () => {
  const { 
    isSurpriseMeOpen, 
    setIsSurpriseMeOpen, 
    movies, 
    setSelectedMovie, 
    setSelectedTrailerUrl,
    watchlist,
    toggleWatchlist 
  } = useApp();

  const [isSpinning, setIsSpinning] = useState(false);
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);

  const spinReel = () => {
    if (movies.length === 0) return;
    setIsSpinning(true);

    let count = 0;
    const maxSpins = 20;
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * movies.length);
      setCurrentMovie(movies[randomIdx]);
      count++;
      if (count >= maxSpins) {
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 100);
  };

  useEffect(() => {
    if (isSurpriseMeOpen) {
      spinReel();
    }
  }, [isSurpriseMeOpen]);

  if (!isSurpriseMeOpen || !currentMovie) return null;

  const isWatchlisted = watchlist.includes(currentMovie.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cinematic-950/85 backdrop-blur-xl animate-fade-in">
      <div 
        className="relative w-full max-w-xl bg-cinematic-900 border border-gold-500/40 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden glass-panel space-y-6 text-center animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Background Subtle Backdrop */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20 blur-xl -z-10"
          style={{ backgroundImage: `url(${getSafeImageUrl(currentMovie.backdrop)})` }}
        />

        {/* Close Button */}
        <button
          onClick={() => setIsSurpriseMeOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-widest shadow-glow-gold">
          <Sparkles className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
          <span>{isSpinning ? 'Selecting Your Fate...' : "THAT'S YOUR MOVIE TONIGHT"}</span>
        </div>

        {/* Poster Reel Box */}
        <div className="relative mx-auto w-48 h-72 rounded-2xl overflow-hidden shadow-2xl border-2 border-gold-500/50 bg-cinematic-950 group">
          <img
            src={getSafeImageUrl(currentMovie.poster)}
            alt={currentMovie.title}
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80';
            }}
            className={`w-full h-full object-cover transition-transform duration-300 ${
              isSpinning ? 'scale-110 filter blur-[1px]' : 'scale-100'
            }`}
          />
          <div className="absolute top-3 left-3 bg-cinematic-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-gold-400 flex items-center gap-1 border border-white/10">
            <Star className="w-3.5 h-3.5 fill-gold-400" />
            <span>{currentMovie.rating}</span>
          </div>
        </div>

        {/* Movie Info */}
        <div className="space-y-2">
          <h2 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight">
            {currentMovie.title}
          </h2>
          {currentMovie.tagline && (
            <p className="text-cinematic-300 italic text-xs md:text-sm">
              "{currentMovie.tagline}"
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-cinematic-400 font-semibold pt-1">
            <span>{currentMovie.year}</span>
            <span>·</span>
            <span>{currentMovie.runtime} min</span>
            <span>·</span>
            <span>{currentMovie.genres.join(', ')}</span>
          </div>
          <p className="text-xs md:text-sm text-cinematic-300 line-clamp-3 max-w-md mx-auto pt-2">
            {currentMovie.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            disabled={isSpinning}
            onClick={() => {
              setIsSurpriseMeOpen(false);
              setSelectedTrailerUrl(currentMovie.trailer);
            }}
            className="px-5 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-cinematic-950 font-bold text-xs md:text-sm flex items-center gap-2 shadow-glow-gold"
          >
            <Play className="w-4 h-4 fill-cinematic-950" />
            <span>Watch Trailer</span>
          </button>

          <button
            disabled={isSpinning}
            onClick={() => toggleWatchlist(currentMovie.id)}
            className={`px-4 py-3 rounded-xl font-bold text-xs md:text-sm flex items-center gap-2 border transition-all ${
              isWatchlisted
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                : 'glass-panel text-white hover:bg-white/10 border-white/20'
            }`}
          >
            {isWatchlisted ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>Watchlist</span>
          </button>

          <button
            disabled={isSpinning}
            onClick={spinReel}
            className="p-3 rounded-xl glass-panel text-cinematic-300 hover:text-white border-white/20 hover:bg-white/10"
            title="Spin Again"
          >
            <RefreshCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
          </button>

          <button
            disabled={isSpinning}
            onClick={() => {
              setIsSurpriseMeOpen(false);
              setSelectedMovie(currentMovie);
            }}
            className="px-4 py-3 rounded-xl glass-panel text-white hover:bg-white/10 border-white/20 text-xs font-semibold"
          >
            Open Details
          </button>
        </div>
      </div>
    </div>
  );
};
