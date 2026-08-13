import React from 'react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';
import { Film, Compass, Bookmark, FolderHeart, User } from 'lucide-react';

export const MobileNavbar: React.FC = () => {
  const { activeTab, setActiveTab, watchlist } = useApp();

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: 'Discover', icon: Film },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'watchlist', label: 'Watchlist', icon: Bookmark },
    { id: 'collections', label: 'Collections', icon: FolderHeart },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pb-3 pt-1 pointer-events-auto">
      <nav className="glass-panel rounded-2xl px-4 py-2.5 flex items-center justify-around shadow-2xl border border-white/10 bg-cinematic-950/90 backdrop-blur-2xl">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                isActive ? 'text-gold-400 font-bold scale-110' : 'text-cinematic-400 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-gold-400' : 'text-cinematic-400'}`} />
              <span className="text-[10px] tracking-tight">{item.label}</span>

              {item.id === 'watchlist' && watchlist.length > 0 && (
                <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-gold-500 shadow-glow-gold" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
