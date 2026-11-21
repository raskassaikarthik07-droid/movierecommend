import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Flame, Brain, Laugh, Heart, Ghost, Smile, Compass } from 'lucide-react';
import { MovieCard } from './MovieCard';

export const MoodSelector: React.FC = () => {
  const { movies } = useApp();
  const [selectedMood, setSelectedMood] = useState<string>('Make Me Think');

  const moods = [
    { id: 'Make Me Think', label: 'Make Me Think', icon: Brain, color: 'from-amber-500/20 to-gold-500/20 text-gold-400 border-gold-500/40' },
    { id: 'Adrenaline', label: 'Adrenaline', icon: Flame, color: 'from-rose-500/20 to-orange-500/20 text-rose-400 border-rose-500/40' },
    { id: 'Escape Reality', label: 'Escape Reality', icon: Compass, color: 'from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/40' },
    { id: 'Funny', label: 'Funny', icon: Laugh, color: 'from-yellow-500/20 to-amber-500/20 text-yellow-400 border-yellow-500/40' },
    { id: 'Romantic', label: 'Romantic', icon: Heart, color: 'from-pink-500/20 to-rose-500/20 text-pink-400 border-pink-500/40' },
    { id: 'Scary', label: 'Scary', icon: Ghost, color: 'from-purple-500/20 to-indigo-500/20 text-purple-400 border-purple-500/40' },
    { id: 'Emotional', label: 'Emotional', icon: Smile, color: 'from-teal-500/20 to-emerald-500/20 text-teal-400 border-teal-500/40' },
  ];

  const matchedMovies = movies
    .filter(m => m.moods.includes(selectedMood))
    .slice(0, 6);

  return (
    <section className="space-y-6 py-6 p-6 rounded-3xl bg-gradient-to-b from-cinematic-900 to-cinematic-950 border border-white/10 shadow-2xl relative overflow-hidden">
      
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-gold-500 font-bold text-xs uppercase tracking-widest mb-1">
          <Sparkles className="w-4 h-4" />
          <span>Mood Discovery Engine</span>
        </div>
        <h2 className="font-display font-bold text-2xl md:text-3xl text-white">
          What are you in the mood for?
        </h2>
        <p className="text-xs md:text-sm text-cinematic-400">
          Select how you want to feel right now, and CineVault will curate your match.
        </p>
      </div>

      {/* Mood Pills Row */}
      <div className="flex flex-wrap gap-2.5">
        {moods.map(m => {
          const Icon = m.icon;
          const isSelected = selectedMood === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setSelectedMood(m.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border transition-all duration-300 ${
                isSelected
                  ? `bg-gradient-to-r ${m.color} scale-105 shadow-lg`
                  : 'bg-white/5 border-white/10 text-cinematic-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Matches Grid */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-cinematic-400">
            {selectedMood} Matches ({matchedMovies.length})
          </span>
          <span className="text-xs font-semibold text-gold-400">
            96% Match Accuracy
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
          {matchedMovies.map(movie => (
            <div key={movie.id} className="relative">
              <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded-md bg-gold-500 text-cinematic-950 font-black text-[10px]">
                96% MATCH
              </div>
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
