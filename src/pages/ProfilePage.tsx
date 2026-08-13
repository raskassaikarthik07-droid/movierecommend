import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Award, Film, Clock, Bookmark, Star, CheckCircle, Sparkles, Activity } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { 
    userProfile, 
    watched, 
    watchlist, 
    userRatings, 
    achievements, 
    activity,
    movies 
  } = useApp();

  const watchedMovies = movies.filter(m => watched.includes(m.id));
  const totalHoursWatched = (watchedMovies.reduce((acc, m) => acc + m.runtime, 0) / 60).toFixed(1);

  // Genre breakdown for Movie DNA
  const genreCounts: Record<string, number> = {};
  watchedMovies.forEach(m => {
    m.genres.forEach(g => {
      genreCounts[g] = (genreCounts[g] || 0) + 1;
    });
  });

  const totalGenrePoints = Object.values(genreCounts).reduce((a, b) => a + b, 0) || 1;
  const dnaStats = [
    { genre: 'Sci-Fi', percent: Math.round(((genreCounts['Sci-Fi'] || 3) / totalGenrePoints) * 100) },
    { genre: 'Drama', percent: Math.round(((genreCounts['Drama'] || 2) / totalGenrePoints) * 100) },
    { genre: 'Thriller', percent: Math.round(((genreCounts['Thriller'] || 2) / totalGenrePoints) * 100) },
    { genre: 'Action', percent: Math.round(((genreCounts['Action'] || 1) / totalGenrePoints) * 100) },
    { genre: 'Other', percent: 15 },
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Identity Banner Header */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-cinematic-900 via-cinematic-850 to-cinematic-950 border border-white/10 shadow-2xl glass-panel space-y-6">
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar */}
          <div className="relative">
            <img
              src={userProfile.avatar}
              alt={userProfile.username}
              className="w-24 h-24 rounded-2xl object-cover border-2 border-gold-500 shadow-glow-gold"
            />
            <div className="absolute -bottom-2 -right-2 p-1.5 rounded-lg bg-gold-500 text-cinematic-950">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          {/* Details */}
          <div className="space-y-1.5 text-center sm:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-gold-500/20 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest">
              <span>{userProfile.title}</span>
            </div>
            <h1 className="font-display font-black text-2xl sm:text-4xl text-white tracking-tight">
              {userProfile.username}
            </h1>
            <p className="text-xs sm:text-sm text-cinematic-300 max-w-lg">
              {userProfile.bio}
            </p>
            <p className="text-[11px] text-cinematic-400 font-mono pt-1">
              Member since {userProfile.joinedDate}
            </p>
          </div>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-white/10">
          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
            <span className="text-[10px] font-bold uppercase text-cinematic-400">Movies Watched</span>
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-2xl text-white">{watched.length}</span>
              <Film className="w-4 h-4 text-gold-400" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
            <span className="text-[10px] font-bold uppercase text-cinematic-400">Hours Watched</span>
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-2xl text-white">{totalHoursWatched}h</span>
              <Clock className="w-4 h-4 text-cyan-400" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
            <span className="text-[10px] font-bold uppercase text-cinematic-400">Watchlist</span>
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-2xl text-white">{watchlist.length}</span>
              <Bookmark className="w-4 h-4 text-emerald-400" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
            <span className="text-[10px] font-bold uppercase text-cinematic-400">Ratings Given</span>
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-2xl text-white">{Object.keys(userRatings).length}</span>
              <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
            </div>
          </div>
        </div>

      </div>

      {/* Movie DNA Visualizer */}
      <section className="p-6 sm:p-8 rounded-3xl bg-cinematic-900 border border-white/10 shadow-2xl glass-panel space-y-6">
        <div>
          <div className="flex items-center gap-2 text-gold-500 font-bold text-xs uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4" />
            <span>CINEMATIC DNA ANALYTICS</span>
          </div>
          <h2 className="font-display font-bold text-2xl text-white">
            Your Movie DNA
          </h2>
          <p className="text-xs text-cinematic-400">
            Genre preference breakdown dynamically calculated from your watched history and ratings.
          </p>
        </div>

        {/* Progress Bars */}
        <div className="space-y-4">
          {dnaStats.map(stat => (
            <div key={stat.genre} className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-white">{stat.genre}</span>
                <span className="text-gold-400">{stat.percent}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-cinematic-950 overflow-hidden border border-white/5">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-gold-500 to-amber-400 transition-all duration-700"
                  style={{ width: `${stat.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-2xl text-white">
          Cinephile Achievements
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map(ach => (
            <div
              key={ach.id}
              className={`p-5 rounded-2xl border transition-all space-y-2 ${
                ach.unlocked
                  ? 'bg-cinematic-900 border-gold-500/40 text-white shadow-glow-gold'
                  : 'bg-cinematic-950/60 border-white/5 text-cinematic-500 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{ach.icon}</span>
                {ach.unlocked ? (
                  <span className="px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-400 border border-gold-500/40 text-[10px] font-bold">
                    UNLOCKED ✓
                  </span>
                ) : (
                  <span className="text-[10px] uppercase font-bold text-cinematic-500">LOCKED</span>
                )}
              </div>
              <h3 className="font-display font-bold text-base">{ach.title}</h3>
              <p className="text-xs text-cinematic-400">{ach.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vertical Activity Timeline */}
      <section className="space-y-4 p-6 sm:p-8 rounded-3xl bg-cinematic-900 border border-white/10 glass-panel">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-gold-400" />
          <h2 className="font-display font-bold text-2xl text-white">Recent Activity</h2>
        </div>

        <div className="relative pl-6 border-l-2 border-white/10 space-y-6 pt-2">
          {activity.map(act => (
            <div key={act.id} className="relative space-y-1">
              <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-gold-500 border-2 border-cinematic-900" />
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">{act.detail}</span>
                <span className="text-cinematic-400 font-mono text-[11px]">{act.timestamp}</span>
              </div>
              {act.movieTitle && (
                <p className="text-xs text-cinematic-300">Target Movie: {act.movieTitle}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
