import React from 'react';
import { useApp } from '../context/AppContext';
import { Columns3, Plus, X, Award, Star, Clock, Trophy, Sparkles } from 'lucide-react';
import { getSafeImageUrl } from '../utils/imageUtils';

export const ComparePage: React.FC = () => {
  const { 
    compareMovieIds, 
    removeFromCompare, 
    clearCompare, 
    movies, 
    setIsSearchOpen 
  } = useApp();

  const compareMovies = movies.filter(m => compareMovieIds.includes(m.id));

  // Determine winners
  const highestRatingId = compareMovies.reduce((max, m) => (m.rating > (max?.rating || 0) ? m : max), compareMovies[0])?.id;
  const longestRuntimeId = compareMovies.reduce((max, m) => (m.runtime > (max?.runtime || 0) ? m : max), compareMovies[0])?.id;
  const highestPopularityId = compareMovies.reduce((max, m) => (m.popularity > (max?.popularity || 0) ? m : max), compareMovies[0])?.id;

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2">
            <Columns3 className="w-3.5 h-3.5" />
            <span>SIDE-BY-SIDE MATRIX</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Movie Comparison Engine
          </h1>
          <p className="text-cinematic-300 text-sm mt-1">
            Compare up to 3 cinema masterpieces across rating, runtime, popularity, and acclaim.
          </p>
        </div>

        {compareMovies.length > 0 && (
          <button
            onClick={clearCompare}
            className="px-4 py-2.5 rounded-xl bg-white/10 text-cinematic-300 hover:text-white text-xs font-bold border border-white/10 shrink-0"
          >
            Clear Comparison
          </button>
        )}
      </div>

      {compareMovies.length > 0 ? (
        <div className="space-y-8">
          {/* Movie Cards Comparison Grid Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {compareMovies.map(movie => (
              <div key={movie.id} className="relative rounded-3xl bg-cinematic-900 border border-white/10 p-5 space-y-4 glass-card text-center">
                <button
                  onClick={() => removeFromCompare(movie.id)}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-cinematic-950/80 text-cinematic-400 hover:text-white border border-white/10"
                  title="Remove from comparison"
                >
                  <X className="w-4 h-4" />
                </button>

                <img
                  src={getSafeImageUrl(movie.poster)}
                  alt={movie.title}
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80';
                  }}
                  className="w-36 h-52 object-cover rounded-2xl mx-auto shadow-2xl bg-cinematic-950"
                />

                <div>
                  <h3 className="font-display font-bold text-lg text-white">{movie.title}</h3>
                  <p className="text-xs text-cinematic-400">{movie.year} · {movie.director}</p>
                </div>
              </div>
            ))}

            {compareMovies.length < 3 && (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="h-full min-h-[300px] rounded-3xl border-2 border-dashed border-white/15 hover:border-gold-500/50 bg-white/5 flex flex-col items-center justify-center gap-3 text-cinematic-400 hover:text-white transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 group-hover:bg-gold-500/20 group-hover:text-gold-400 flex items-center justify-center transition-colors">
                  <Plus className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold">Add Movie to Compare</span>
              </button>
            )}
          </div>

          {/* Comparison Matrix Table */}
          <div className="rounded-3xl bg-cinematic-900 border border-white/10 glass-panel overflow-hidden">
            <table className="w-full text-left text-xs md:text-sm">
              <tbody className="divide-y divide-white/10">
                
                {/* Metric: Rating */}
                <tr>
                  <td className="p-4 font-bold text-cinematic-400 uppercase text-xs w-1/4">Rating Score</td>
                  {compareMovies.map(movie => (
                    <td key={movie.id} className="p-4 font-bold text-white">
                      <div className="flex items-center gap-2">
                        <span className="text-gold-400">★ {movie.rating}/10</span>
                        {movie.id === highestRatingId && (
                          <span className="px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-400 border border-gold-500/40 text-[10px] flex items-center gap-1">
                            <Trophy className="w-3 h-3" /> WINNER
                          </span>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Metric: Runtime */}
                <tr>
                  <td className="p-4 font-bold text-cinematic-400 uppercase text-xs">Runtime</td>
                  {compareMovies.map(movie => (
                    <td key={movie.id} className="p-4 text-cinematic-200">
                      <div className="flex items-center gap-2">
                        <span>{movie.runtime} minutes</span>
                        {movie.id === longestRuntimeId && (
                          <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 text-[10px]">
                            LONGEST
                          </span>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Metric: Genres */}
                <tr>
                  <td className="p-4 font-bold text-cinematic-400 uppercase text-xs">Genres</td>
                  {compareMovies.map(movie => (
                    <td key={movie.id} className="p-4 text-cinematic-300">
                      {movie.genres.join(', ')}
                    </td>
                  ))}
                </tr>

                {/* Metric: Popularity */}
                <tr>
                  <td className="p-4 font-bold text-cinematic-400 uppercase text-xs">Popularity Score</td>
                  {compareMovies.map(movie => (
                    <td key={movie.id} className="p-4 text-cinematic-200">
                      <div className="flex items-center gap-2">
                        <span>{movie.popularity}</span>
                        {movie.id === highestPopularityId && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px]">
                            MOST POPULAR
                          </span>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Metric: Awards */}
                <tr>
                  <td className="p-4 font-bold text-cinematic-400 uppercase text-xs">Awards & Acclaim</td>
                  {compareMovies.map(movie => (
                    <td key={movie.id} className="p-4 text-cinematic-300 italic">
                      {movie.awards || 'Official Selection'}
                    </td>
                  ))}
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 bg-cinematic-900/60 rounded-3xl border border-white/10 max-w-xl mx-auto">
          <Columns3 className="w-12 h-12 text-cyan-400/60 mx-auto" />
          <h3 className="font-display font-bold text-xl text-white">No Movies Selected for Comparison</h3>
          <p className="text-xs text-cinematic-300">
            Search for movies or click the compare icon on any movie card to see a side-by-side metric comparison.
          </p>
          <button
            onClick={() => setIsSearchOpen(true)}
            className="px-6 py-3 rounded-xl bg-cyan-500 text-cinematic-950 font-bold text-xs shadow-glow-cyan"
          >
            SEARCH MOVIES TO COMPARE
          </button>
        </div>
      )}
    </div>
  );
};
