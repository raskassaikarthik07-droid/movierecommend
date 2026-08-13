import React from 'react';
import { useApp } from '../context/AppContext';
import { X, SlidersHorizontal, RotateCcw, Check } from 'lucide-react';

export const FilterDrawer: React.FC = () => {
  const { 
    isFilterOpen, 
    setIsFilterOpen, 
    filters, 
    setFilters, 
    resetFilters, 
    movies 
  } = useApp();

  if (!isFilterOpen) return null;

  const genres = ['All', 'Sci-Fi', 'Action', 'Drama', 'Adventure', 'Crime', 'Comedy', 'Mystery', 'Animation', 'Horror', 'Romance'];

  // Count matching movies
  const matchCount = movies.filter(m => {
    if (filters.genre !== 'All' && !m.genres.includes(filters.genre)) return false;
    if (m.rating < filters.ratingMin) return false;
    if (m.runtime > filters.runtimeMax) return false;
    if (m.year < filters.yearRange[0] || m.year > filters.yearRange[1]) return false;
    return true;
  }).length;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-cinematic-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="w-full max-w-md bg-cinematic-900 border-l border-white/10 h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto glass-panel animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-gold-400" />
              <h2 className="font-display font-bold text-lg text-white">Filter & Sort Movies</h2>
            </div>
            <button
              onClick={() => setIsFilterOpen(false)}
              className="p-1.5 rounded-lg bg-white/10 text-cinematic-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Genre Filter */}
          <div className="space-y-2">
            <label className="text-xs uppercase font-bold text-cinematic-400 tracking-wider">Genre</label>
            <div className="flex flex-wrap gap-2">
              {genres.map(g => (
                <button
                  key={g}
                  onClick={() => setFilters(prev => ({ ...prev, genre: g }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    filters.genre === g
                      ? 'bg-gold-500 text-cinematic-950 border-gold-400 shadow-glow-gold'
                      : 'bg-white/5 border-white/10 text-cinematic-300 hover:text-white'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Rating Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label className="uppercase font-bold text-cinematic-400 tracking-wider">Minimum Rating</label>
              <span className="font-bold text-gold-400">★ {filters.ratingMin}+</span>
            </div>
            <input
              type="range"
              min="0"
              max="9"
              step="0.5"
              value={filters.ratingMin}
              onChange={e => setFilters(prev => ({ ...prev, ratingMin: parseFloat(e.target.value) }))}
              className="w-full accent-gold-500 bg-cinematic-950 rounded-lg cursor-pointer"
            />
          </div>

          {/* Runtime Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label className="uppercase font-bold text-cinematic-400 tracking-wider">Max Runtime</label>
              <span className="font-bold text-gold-400">{filters.runtimeMax} min</span>
            </div>
            <input
              type="range"
              min="90"
              max="240"
              step="10"
              value={filters.runtimeMax}
              onChange={e => setFilters(prev => ({ ...prev, runtimeMax: parseInt(e.target.value) }))}
              className="w-full accent-gold-500 bg-cinematic-950 rounded-lg cursor-pointer"
            />
          </div>

          {/* Sort By */}
          <div className="space-y-2">
            <label className="text-xs uppercase font-bold text-cinematic-400 tracking-wider">Sort By</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'popularity', label: 'Popularity' },
                { id: 'rating', label: 'Highest Rated' },
                { id: 'releaseDate', label: 'Newest' },
                { id: 'title', label: 'Title (A-Z)' },
              ].map(option => (
                <button
                  key={option.id}
                  onClick={() => setFilters(prev => ({ ...prev, sortBy: option.id as any }))}
                  className={`p-2.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                    filters.sortBy === option.id
                      ? 'bg-gold-500/20 border-gold-500/50 text-gold-400'
                      : 'bg-white/5 border-white/10 text-cinematic-300 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-white/10 space-y-3">
          <div className="text-center text-xs font-bold text-cinematic-300">
            <span className="text-gold-400">{matchCount}</span> movies match your taste
          </div>

          <div className="flex gap-3">
            <button
              onClick={resetFilters}
              className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-cinematic-300 flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>

            <button
              onClick={() => setIsFilterOpen(false)}
              className="flex-1 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-cinematic-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-glow-gold"
            >
              <Check className="w-4 h-4" />
              <span>Apply Filters</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
