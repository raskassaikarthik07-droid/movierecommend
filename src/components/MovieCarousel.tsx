import React, { useRef } from 'react';
import { Movie } from '../types';
import { MovieCard } from './MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface MovieCarouselProps {
  title: string;
  subtitle?: string;
  badge?: string;
  movies: Movie[];
}

export const MovieCarousel: React.FC<MovieCarouselProps> = ({ title, subtitle, badge, movies }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setActiveTab } = useApp();

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = direction === 'left' ? -600 : 600;
      containerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="space-y-4 py-4">
      {/* Header Row */}
      <div className="flex items-end justify-between px-1">
        <div>
          {badge && (
            <span className="text-[10px] font-bold uppercase tracking-widest text-gold-500 mb-1 block">
              {badge}
            </span>
          )}
          <h2 className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs md:text-sm text-cinematic-400 font-light mt-0.5">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('explore')}
            className="text-xs font-semibold text-gold-400 hover:text-gold-300 mr-2 transition-colors"
          >
            View All →
          </button>
          
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-xl glass-panel text-cinematic-300 hover:text-white border-white/10 hover:bg-white/10 transition-all"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-xl glass-panel text-cinematic-300 hover:text-white border-white/10 hover:bg-white/10 transition-all"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scrollable Track */}
      <div
        ref={containerRef}
        className="flex items-center gap-4 md:gap-6 overflow-x-auto no-scrollbar py-2 px-1 scroll-smooth"
      >
        {movies.map(movie => (
          <div key={movie.id} className="w-[180px] sm:w-[200px] md:w-[220px] lg:w-[230px] xl:w-[240px] shrink-0">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
};
