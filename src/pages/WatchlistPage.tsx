import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MovieCard } from '../components/MovieCard';
import { Bookmark, Clock, CheckCircle2, Star, Heart, Film } from 'lucide-react';

export const WatchlistPage: React.FC = () => {
  const { 
    movies, 
    watchlist, 
    watched, 
    favorites, 
    userRatings, 
    setActiveTab 
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'all' | 'unwatched' | 'watched' | 'favorites'>('all');

  const watchlistedMovies = movies.filter(m => watchlist.includes(m.id));

  // Compute Metrics
  const totalSaved = watchlistedMovies.length;
  const watchedCount = watchlistedMovies.filter(m => watched.includes(m.id)).length;
  const totalRuntimeMinutes = watchlistedMovies.reduce((acc, m) => acc + m.runtime, 0);
  const hoursPlanned = (totalRuntimeMinutes / 60).toFixed(1);
  const avgRating = totalSaved > 0 
    ? (watchlistedMovies.reduce((acc, m) => acc + m.rating, 0) / totalSaved).toFixed(1) 
    : '0.0';

  // Filtered Tab Movies
  const displayedMovies = watchlistedMovies.filter(m => {
    if (activeSubTab === 'unwatched') return !watched.includes(m.id);
    if (activeSubTab === 'watched') return watched.includes(m.id);
    if (activeSubTab === 'favorites') return favorites.includes(m.id);
    return true;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Page Header & Stats Dashboard */}
      <div className="space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest mb-2">
            <Bookmark className="w-3.5 h-3.5" />
            <span>PERSONAL LIBRARY</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            My Watchlist
          </h1>
          <p className="text-cinematic-300 text-sm mt-1">
            Track, rate, and manage your saved movie universe.
          </p>
        </div>

        {/* 4 Dashboard Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-cinematic-900 border border-white/10 glass-panel space-y-1">
            <span className="text-[10px] font-bold uppercase text-cinematic-400">Movies Saved</span>
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-2xl md:text-3xl text-white">{totalSaved}</span>
              <Bookmark className="w-5 h-5 text-gold-400" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cinematic-900 border border-white/10 glass-panel space-y-1">
            <span className="text-[10px] font-bold uppercase text-cinematic-400">Watched</span>
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-2xl md:text-3xl text-emerald-400">{watchedCount}</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cinematic-900 border border-white/10 glass-panel space-y-1">
            <span className="text-[10px] font-bold uppercase text-cinematic-400">Hours Planned</span>
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-2xl md:text-3xl text-cyan-400">{hoursPlanned}h</span>
              <Clock className="w-5 h-5 text-cyan-400" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cinematic-900 border border-white/10 glass-panel space-y-1">
            <span className="text-[10px] font-bold uppercase text-cinematic-400">Average Rating</span>
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-2xl md:text-3xl text-gold-400">★ {avgRating}</span>
              <Star className="w-5 h-5 text-gold-400 fill-gold-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        {[
          { id: 'all', label: `All Movies (${totalSaved})` },
          { id: 'unwatched', label: `Unwatched (${totalSaved - watchedCount})` },
          { id: 'watched', label: `Watched (${watchedCount})` },
          { id: 'favorites', label: `Favorites (${watchlistedMovies.filter(m => favorites.includes(m.id)).length})` },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === tab.id
                ? 'bg-gold-500 text-cinematic-950 shadow-glow-gold'
                : 'text-cinematic-300 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid or Empty State */}
      {displayedMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-4 md:gap-6">
          {displayedMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 bg-cinematic-900/60 rounded-3xl border border-white/10 max-w-xl mx-auto">
          <Film className="w-12 h-12 text-gold-500/60 mx-auto" />
          <h3 className="font-display font-bold text-xl text-white">Your Watchlist is Waiting</h3>
          <p className="text-xs text-cinematic-300">
            Let's find something worth remembering. Discover trending movies and save them to your library.
          </p>
          <button
            onClick={() => setActiveTab('explore')}
            className="px-6 py-3 rounded-xl bg-gold-500 text-cinematic-950 font-bold text-xs shadow-glow-gold"
          >
            EXPLORE MOVIES
          </button>
        </div>
      )}
    </div>
  );
};
