import React from 'react';
import { useApp } from '../context/AppContext';
import { Hero } from '../components/Hero';
import { MovieCarousel } from '../components/MovieCarousel';
import { MoodSelector } from '../components/MoodSelector';
import { Sparkles, Play, Check, Plus, Star } from 'lucide-react';
import { MovieCard } from '../components/MovieCard';
import { getSafeImageUrl } from '../utils/imageUtils';

export const HomePage: React.FC = () => {
  const { movies, setSelectedTrailerUrl, toggleWatchlist, watchlist, setSelectedMovie } = useApp();

  const heroMovie = movies.find(m => m.id === '157336') || movies[0]; // Interstellar
  const tonightsPick = movies.find(m => m.id === '693134') || movies[1]; // Dune Part Two
  const continueWatching = movies.find(m => m.id === '414906') || movies[2]; // The Batman

  const isWatchlisted = watchlist.includes(tonightsPick.id);

  return (
    <div className="space-y-12 pb-16">
      {/* 1. Atmospheric Hero Section */}
      <Hero movie={heroMovie} />

      {/* 2. Trending Now Carousel */}
      <MovieCarousel
        title="Trending Now"
        subtitle="Most watched movies across the globe this week"
        badge="POPULAR CHOICE"
        movies={movies.slice(0, 10)}
      />

      {/* 3. Tonight's Pick Feature Banner */}
      <section className="relative p-6 sm:p-8 md:p-10 rounded-3xl bg-gradient-to-r from-cinematic-900 via-cinematic-850 to-cinematic-950 border border-gold-500/30 shadow-2xl overflow-hidden group">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 blur-md -z-10 group-hover:scale-105 transition-transform duration-700"
          style={{ backgroundImage: `url(${getSafeImageUrl(tonightsPick.backdrop)})` }}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>TONIGHT'S PICK · 96% MATCH</span>
            </div>

            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
              {tonightsPick.title}
            </h2>

            <p className="text-cinematic-300 text-sm sm:text-base leading-relaxed max-w-xl">
              {tonightsPick.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-cinematic-300 font-semibold pt-1">
              <span className="px-2.5 py-1 rounded-md bg-gold-500/20 text-gold-400 border border-gold-500/30">
                ★ {tonightsPick.rating}
              </span>
              <span>{tonightsPick.year}</span>
              <span>·</span>
              <span>{tonightsPick.runtime} min</span>
              <span>·</span>
              <span>Director: {tonightsPick.director}</span>
            </div>

            {/* Why This Pick List */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5 text-xs text-cinematic-300">
              <span className="font-bold text-white uppercase text-[10px] tracking-wider block mb-1">
                WHY THIS MOVIE FOR YOU?
              </span>
              <p className="flex items-center gap-2">✓ Matches your favorite genre: {tonightsPick.genres.slice(0, 2).join(', ')}</p>
              <p className="flex items-center gap-2">✓ Rated higher than 95% of films in your library</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setSelectedTrailerUrl(tonightsPick.trailer)}
                className="px-5 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-cinematic-950 font-bold text-xs md:text-sm flex items-center gap-2 shadow-glow-gold"
              >
                <Play className="w-4 h-4 fill-cinematic-950" />
                <span>Watch Trailer</span>
              </button>

              <button
                onClick={() => toggleWatchlist(tonightsPick.id)}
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
                onClick={() => setSelectedMovie(tonightsPick)}
                className="px-4 py-3 rounded-xl glass-panel text-white hover:bg-white/10 border-white/20 text-xs font-semibold"
              >
                View Details
              </button>
            </div>
          </div>

          {/* Featured Card Right */}
          <div className="hidden lg:block w-64 mx-auto rotate-2 group-hover:rotate-0 transition-transform duration-500">
            <MovieCard movie={tonightsPick} />
          </div>
        </div>
      </section>

      {/* 4. Continue Watching Banner */}
      <section className="p-6 rounded-2xl bg-cinematic-900 border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="font-display font-bold text-lg text-white">Continue Watching</h3>
          </div>
          <span className="text-xs text-cinematic-400 font-mono">48 min remaining</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl bg-cinematic-950 border border-white/5">
          <img
            src={getSafeImageUrl(continueWatching.backdrop)}
            alt={continueWatching.title}
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80';
            }}
            className="w-full sm:w-48 h-28 object-cover rounded-lg shrink-0 bg-cinematic-900"
          />
          <div className="flex-1 w-full space-y-2">
            <h4 className="font-bold text-base text-white">{continueWatching.title}</h4>
            <p className="text-xs text-cinematic-400 line-clamp-1">{continueWatching.tagline}</p>
            
            {/* Progress Bar */}
            <div className="w-full bg-cinematic-800 h-2 rounded-full overflow-hidden">
              <div className="bg-gold-500 h-full w-3/4 rounded-full" />
            </div>

            <div className="flex items-center justify-between text-xs text-cinematic-400 pt-1">
              <span>72% Completed</span>
              <button
                onClick={() => setSelectedTrailerUrl(continueWatching.trailer)}
                className="text-gold-400 font-bold hover:underline flex items-center gap-1"
              >
                <Play className="w-3 h-3 fill-gold-400" /> Resume Movie
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Mood Discovery Section */}
      <MoodSelector />

      {/* 6. Because You Watched Interstellar */}
      <MovieCarousel
        title="Because You Watched Interstellar"
        subtitle="Mind-bending sci-fi epics and atmospheric masterpieces"
        badge="RECOMMENDED FOR YOU"
        movies={movies.filter(m => m.genres.includes('Sci-Fi'))}
      />

      {/* 7. Hidden Gems */}
      <MovieCarousel
        title="Hidden Gems"
        subtitle="Critically acclaimed movies waiting to be discovered"
        badge="CURATED SELECTION"
        movies={[...movies].sort((a, b) => b.rating - a.rating).slice(8, 18)}
      />
    </div>
  );
};
