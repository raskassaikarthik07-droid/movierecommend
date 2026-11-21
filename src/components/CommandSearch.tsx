import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Search, X, Film, Star, Clock, Sparkles } from 'lucide-react';
import { Movie } from '../types';
import { getSafeImageUrl } from '../utils/imageUtils';

export const CommandSearch: React.FC = () => {
  const { 
    isSearchOpen, 
    setIsSearchOpen, 
    movies, 
    setSelectedMovie 
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<string[]>(['Interstellar', 'Christopher Nolan', 'Sci-Fi', 'Dune']);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter results by query
  const filteredMovies = query.trim()
    ? movies.filter(m => {
        const q = query.toLowerCase();
        return (
          m.title.toLowerCase().includes(q) ||
          m.director.toLowerCase().includes(q) ||
          m.cast.some(c => c.toLowerCase().includes(q)) ||
          m.genres.some(g => g.toLowerCase().includes(q))
        );
      }).slice(0, 8)
    : [];

  // Keyboard shortcut Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isSearchOpen]);

  // Handle arrow key navigation
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (filteredMovies.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredMovies.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredMovies.length) % filteredMovies.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const selected = filteredMovies[selectedIndex];
      if (selected) {
        handleSelectMovie(selected);
      }
    }
  };

  const handleSelectMovie = (movie: Movie) => {
    if (!recentSearches.includes(movie.title)) {
      setRecentSearches(prev => [movie.title, ...prev.slice(0, 4)]);
    }
    setIsSearchOpen(false);
    setSelectedMovie(movie);
  };

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-cinematic-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="w-full max-w-2xl bg-cinematic-900 border border-white/15 rounded-2xl shadow-2xl overflow-hidden glass-panel flex flex-col max-h-[80vh] animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Bar Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-cinematic-950/50">
          <Search className="w-5 h-5 text-gold-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search movies, actors, directors, genres... (e.g. Interstellar, Nolan)"
            className="w-full bg-transparent text-white placeholder-cinematic-400 text-sm md:text-base outline-none font-medium"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-cinematic-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={() => setIsSearchOpen(false)}
            className="px-2 py-1 text-xs font-semibold rounded bg-white/10 text-cinematic-300 hover:text-white"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="overflow-y-auto p-4 space-y-4 max-h-[60vh]">
          {query.trim() ? (
            filteredMovies.length > 0 ? (
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cinematic-400 px-2 block mb-2">
                  Matching Movies ({filteredMovies.length})
                </span>
                {filteredMovies.map((movie, idx) => (
                  <div
                    key={movie.id}
                    onClick={() => handleSelectMovie(movie)}
                    className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all ${
                      idx === selectedIndex 
                        ? 'bg-gold-500/20 border border-gold-500/40 text-white shadow-glow-gold' 
                        : 'hover:bg-white/5 border border-transparent text-cinematic-200'
                    }`}
                  >
                    <img
                      src={getSafeImageUrl(movie.poster)}
                      alt={movie.title}
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                      className="w-12 h-16 object-cover rounded-lg shrink-0 bg-cinematic-950"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-bold text-sm text-white truncate">
                          {movie.title}
                        </h4>
                        <div className="flex items-center gap-1 text-xs font-bold text-gold-400 shrink-0">
                          <Star className="w-3 h-3 fill-gold-400" />
                          <span>{movie.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-cinematic-400 truncate mt-0.5">
                        {movie.director} · {movie.year} · {movie.genres.join(', ')}
                      </p>
                      <p className="text-xs text-cinematic-300 line-clamp-1 mt-1 font-light">
                        {movie.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-cinematic-400 space-y-2">
                <Film className="w-10 h-10 mx-auto text-cinematic-600" />
                <p className="text-sm">No movies found matching "{query}"</p>
                <p className="text-xs text-cinematic-500">Try searching for a genre like "Sci-Fi" or director like "Nolan"</p>
              </div>
            )
          ) : (
            <div className="space-y-4">
              {/* Recent & Trending Tags */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-cinematic-400 block mb-2">
                  Recent Searches
                </span>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map(term => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-cinematic-300 hover:text-white transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-500 block mb-2 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Popular Genres
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Sci-Fi', 'Action', 'Drama', 'Thriller', 'Animation', 'Crime'].map(g => (
                    <button
                      key={g}
                      onClick={() => setQuery(g)}
                      className="px-3 py-1.5 rounded-lg bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 text-xs font-semibold text-gold-400 transition-colors"
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Keyboard Helper Footer */}
        <div className="px-5 py-2.5 border-t border-white/10 bg-cinematic-950/60 flex items-center justify-between text-[11px] text-cinematic-400">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1 py-0.5 bg-white/10 rounded">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1 py-0.5 bg-white/10 rounded">↵</kbd> Select</span>
            <span><kbd className="px-1 py-0.5 bg-white/10 rounded">ESC</kbd> Close</span>
          </div>
          <span className="text-gold-500 font-semibold">CineVault Search OS</span>
        </div>
      </div>
    </div>
  );
};
