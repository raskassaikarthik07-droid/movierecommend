import React from 'react';
import { useApp } from '../context/AppContext';
import { MovieCard } from '../components/MovieCard';
import { Search, SlidersHorizontal, RotateCcw, Compass, Film } from 'lucide-react';

export const ExplorePage: React.FC = () => {
  const { 
    movies, 
    filters, 
    setFilters, 
    resetFilters, 
    setIsFilterOpen 
  } = useApp();

  const genres = ['All', 'Sci-Fi', 'Action', 'Drama', 'Adventure', 'Crime', 'Comedy', 'Mystery', 'Animation', 'Horror', 'Romance'];

  // Filter movies based on filter state
  let filteredMovies = movies.filter(m => {
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const matchQuery = 
        m.title.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q) ||
        m.cast.some(c => c.toLowerCase().includes(q)) ||
        m.genres.some(g => g.toLowerCase().includes(q));
      if (!matchQuery) return false;
    }
    if (filters.genre !== 'All' && !m.genres.includes(filters.genre)) return false;
    if (m.rating < filters.ratingMin) return false;
    if (m.runtime > filters.runtimeMax) return false;
    if (m.year < filters.yearRange[0] || m.year > filters.yearRange[1]) return false;
    return true;
  });

  // Sort movies
  filteredMovies.sort((a, b) => {
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    if (filters.sortBy === 'releaseDate') return b.year - a.year;
    if (filters.sortBy === 'title') return a.title.localeCompare(b.title);
    return b.popularity - a.popularity;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="space-y-4 text-center max-w-2xl mx-auto py-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest">
          <Compass className="w-4 h-4" />
          <span>FIND YOUR NEXT MOVIE</span>
        </div>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
          Explore CineVault Catalog
        </h1>
        <p className="text-cinematic-300 text-sm">
          Browse through our curated collection of cinema masterpieces, filtered by your taste.
        </p>

        {/* Large Search Input */}
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={e => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
            placeholder="Search by title, director, actor, or genre..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-cinematic-900 border border-white/15 text-white placeholder-cinematic-400 outline-none focus:border-gold-500/60 shadow-xl"
          />
        </div>
      </div>

      {/* Genre Pills & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-cinematic-900 border border-white/10 glass-panel">
        
        {/* Quick Genre Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 max-w-full">
          {genres.map(g => (
            <button
              key={g}
              onClick={() => setFilters(prev => ({ ...prev, genre: g }))}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                filters.genre === g
                  ? 'bg-gold-500 text-cinematic-950 border-gold-400 font-bold shadow-glow-gold'
                  : 'bg-white/5 border-white/10 text-cinematic-300 hover:text-white'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Filter Drawer Trigger & Sort Dropdown */}
        <div className="flex items-center gap-3 shrink-0">
          <select
            value={filters.sortBy}
            onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
            className="px-3.5 py-2 rounded-xl bg-cinematic-950 border border-white/10 text-xs font-semibold text-cinematic-300 outline-none cursor-pointer"
          >
            <option value="popularity">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="releaseDate">Newest First</option>
            <option value="title">Title (A-Z)</option>
          </select>

          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-500/20 hover:bg-gold-500/30 border border-gold-500/40 text-gold-400 text-xs font-bold transition-all shadow-glow-gold"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

      </div>

      {/* Matching Count & Active Badges */}
      <div className="flex items-center justify-between text-xs text-cinematic-400 font-medium px-1">
        <span>Showing <strong className="text-white">{filteredMovies.length}</strong> movies</span>

        {(filters.genre !== 'All' || filters.ratingMin > 0 || filters.searchQuery) && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-gold-400 hover:underline font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
          </button>
        )}
      </div>

      {/* Responsive Movie Grid */}
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-4 md:gap-6">
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-20 text-center space-y-4 bg-cinematic-900/60 rounded-3xl border border-white/10">
          <Film className="w-12 h-12 text-cinematic-600 mx-auto" />
          <h3 className="font-display font-bold text-xl text-white">No movies match your criteria</h3>
          <p className="text-xs text-cinematic-400 max-w-sm mx-auto">
            Try adjusting your search query, lowering minimum rating filters, or clearing active genre selections.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-xl bg-gold-500 text-cinematic-950 font-bold text-xs shadow-glow-gold"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};
