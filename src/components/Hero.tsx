import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Movie } from '../types';
import { Play, Plus, Check, Star, Info, Clock, Sparkles, Columns3 } from 'lucide-react';
import { getSafeImageUrl } from '../utils/imageUtils';

interface HeroProps {
  movie: Movie;
}

export const Hero: React.FC<HeroProps> = ({ movie }) => {
  const { 
    setSelectedMovie, 
    setSelectedTrailerUrl, 
    watchlist, 
    toggleWatchlist,
    addToCompare,
    compareMovieIds
  } = useApp();

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const isWatchlisted = watchlist.includes(movie.id);
  const isComparing = compareMovieIds.includes(movie.id);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Subtle parallax calculations normalized -1 to 1
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 15;
      setMousePos({ x, y });
    };

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mediaQuery.matches) {
      window.addEventListener('mousemove', handleMouseMove);
    }
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative w-full min-h-[80vh] md:min-h-[85vh] lg:min-h-[88vh] flex items-end pb-12 pt-8 px-6 sm:px-10 md:px-14 lg:px-16 overflow-hidden rounded-3xl mb-12 shadow-2xl border border-white/10 group bg-cinematic-950">
      {/* Background Image Layer with Parallax */}
      <div 
        className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-700 ease-out bg-cinematic-950"
        style={{ 
          backgroundImage: `url(${getSafeImageUrl(movie.backdrop)})`,
          transform: `scale(1.08) translate3d(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px, 0)` 
        }}
      />

      {/* Atmospheric Vignette & Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-cinematic-950 via-cinematic-950/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-cinematic-950 via-cinematic-950/80 to-transparent w-full md:w-3/4" />
      <div className="absolute inset-0 cinematic-vignette opacity-80" />
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Hero Content Box */}
      <div 
        className="relative z-20 max-w-4xl space-y-5 animate-slide-up"
        style={{ transform: `translate3d(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px, 0)` }}
      >
        {/* Spotlight Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Trending Spotlight</span>
        </div>

        {/* Title & Tagline */}
        <div>
          <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none drop-shadow-2xl">
            {movie.title}
          </h1>
          {movie.tagline && (
            <p className="text-cinematic-300 italic text-base md:text-xl mt-2.5 font-light tracking-wide">
              "{movie.tagline}"
            </p>
          )}
        </div>

        {/* Metadata Pill Badge List */}
        <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-medium text-cinematic-200">
          <div className="flex items-center gap-1 bg-gold-500 text-cinematic-950 font-bold px-2.5 py-1 rounded-lg shadow-glow-gold">
            <Star className="w-3.5 h-3.5 fill-cinematic-950 stroke-none" />
            <span>{movie.rating}</span>
          </div>

          <span className="px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/10">
            {movie.year}
          </span>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/10">
            <Clock className="w-3.5 h-3.5 text-gold-400" />
            <span>{movie.runtime} min</span>
          </div>

          {movie.genres.map(genre => (
            <span 
              key={genre}
              className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-cinematic-300 font-semibold"
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Overview Description */}
        <p className="text-cinematic-300 text-sm md:text-base line-clamp-3 md:line-clamp-4 max-w-2xl leading-relaxed font-normal">
          {movie.description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3.5 pt-2">
          {/* Watch Trailer Button */}
          <button
            onClick={() => setSelectedTrailerUrl(movie.trailer)}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-gold-400 to-amber-500 text-cinematic-950 font-bold text-sm flex items-center gap-2.5 shadow-glow-gold hover:scale-105 active:scale-95 transition-transform"
          >
            <Play className="w-4 h-4 fill-cinematic-950" />
            <span>Watch Trailer</span>
          </button>

          {/* Add to Watchlist Button */}
          <button
            onClick={() => toggleWatchlist(movie.id)}
            className={`px-5 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all border ${
              isWatchlisted
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                : 'glass-panel text-white hover:bg-white/10 border-white/20'
            }`}
          >
            {isWatchlisted ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{isWatchlisted ? 'In Watchlist' : 'Watchlist'}</span>
          </button>

          {/* More Details Button */}
          <button
            onClick={() => setSelectedMovie(movie)}
            className="px-5 py-3.5 rounded-xl glass-panel text-white hover:bg-white/10 border-white/20 font-semibold text-sm flex items-center gap-2 transition-all"
          >
            <Info className="w-4 h-4 text-cinematic-300" />
            <span>Details</span>
          </button>

          {/* Compare Button */}
          <button
            onClick={() => addToCompare(movie.id)}
            disabled={isComparing}
            className={`p-3.5 rounded-xl glass-panel font-semibold text-sm flex items-center transition-all ${
              isComparing ? 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10' : 'text-cinematic-300 hover:text-white border-white/20'
            }`}
            title="Add to Movie Comparison"
          >
            <Columns3 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
