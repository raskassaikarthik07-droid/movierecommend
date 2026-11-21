import React from 'react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';
import { 
  Film, 
  Compass, 
  Bookmark, 
  FolderHeart, 
  Sparkles, 
  Search, 
  Sun, 
  Moon, 
  Columns3, 
  User 
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    watchlist, 
    setIsSearchOpen, 
    setIsSurpriseMeOpen, 
    theme, 
    toggleTheme,
    compareMovieIds 
  } = useApp();

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: 'Discover', icon: Film },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'watchlist', label: 'Watchlist', icon: Bookmark },
    { id: 'collections', label: 'Collections', icon: FolderHeart },
    { id: 'compare', label: 'Compare', icon: Columns3 },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 py-3.5 transition-all">
      <div className="w-full max-w-[1920px] mx-auto glass-panel rounded-2xl px-5 sm:px-7 py-3 flex items-center justify-between shadow-2xl border border-white/10 backdrop-blur-xl bg-cinematic-950/80">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-amber-600 flex items-center justify-center shadow-glow-gold group-hover:scale-105 transition-transform">
            <Film className="w-5 h-5 text-cinematic-950 stroke-[2.5]" />
          </div>
          <div>
            <span className="font-display font-bold text-xl tracking-wider text-white flex items-center gap-1">
              CINE<span className="text-gold-500">VAULT</span>
            </span>
            <span className="text-[10px] uppercase font-semibold text-gold-500/80 tracking-widest hidden sm:block">
              Cinematic Discovery
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-cinematic-900/60 p-1.5 rounded-xl border border-white/5">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  isActive 
                    ? 'text-cinematic-950 font-semibold shadow-md' 
                    : 'text-cinematic-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-gold-400 to-amber-500 rounded-lg -z-10 animate-fade-in" />
                )}
                <Icon className={`w-4 h-4 ${isActive ? 'text-cinematic-950' : 'text-cinematic-400'}`} />
                <span>{item.label}</span>

                {item.id === 'watchlist' && watchlist.length > 0 && (
                  <span className={`ml-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                    isActive ? 'bg-cinematic-950 text-gold-400' : 'bg-gold-500/20 text-gold-400'
                  }`}>
                    {watchlist.length}
                  </span>
                )}

                {item.id === 'compare' && compareMovieIds.length > 0 && (
                  <span className={`ml-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                    isActive ? 'bg-cinematic-950 text-gold-400' : 'bg-cyan-500/20 text-cyan-400'
                  }`}>
                    {compareMovieIds.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Quick Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-cinematic-300 text-xs font-medium transition-all group"
            title="Search Movies (Ctrl + K)"
          >
            <Search className="w-4 h-4 text-gold-500 group-hover:scale-110 transition-transform" />
            <span className="hidden lg:inline">Search...</span>
            <kbd className="hidden lg:inline px-1.5 py-0.5 text-[10px] bg-cinematic-800 rounded border border-white/10 text-cinematic-400">
              Ctrl K
            </kbd>
          </button>

          {/* Surprise Me Button */}
          <button
            onClick={() => setIsSurpriseMeOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500/20 to-gold-500/20 hover:from-amber-500/30 hover:to-gold-500/30 border border-gold-500/40 text-gold-400 text-xs font-bold transition-all shadow-glow-gold hover:scale-105"
          >
            <Sparkles className="w-4 h-4 text-gold-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="hidden sm:inline">Surprise Me</span>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-cinematic-300 hover:text-white transition-all"
            title="Toggle Light/Dark Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
          </button>
        </div>

      </div>
    </header>
  );
};
