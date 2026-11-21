import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { getSafeImageUrl } from './utils/imageUtils';
import { Navbar } from './components/Navbar';
import { MobileNavbar } from './components/MobileNavbar';
import { CommandSearch } from './components/CommandSearch';
import { SurpriseMeModal } from './components/SurpriseMeModal';
import { TrailerPlayerModal } from './components/TrailerPlayerModal';
import { MovieDetailsModal } from './components/MovieDetailsModal';
import { FilterDrawer } from './components/FilterDrawer';
import { ToastContainer } from './components/Toast';

// Pages
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { WatchlistPage } from './pages/WatchlistPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ComparePage } from './pages/ComparePage';
import { ProfilePage } from './pages/ProfilePage';

const AppContent: React.FC = () => {
  const { activeTab, hoveredBackdrop } = useApp();

  return (
    <div className="relative min-h-screen bg-cinematic-950 text-cinematic-100 flex flex-col font-sans selection:bg-gold-500 selection:text-cinematic-950">
      
      {/* Signature Feature: Dynamic Atmosphere Backdrop Transition */}
      <div 
        className={`fixed inset-0 pointer-events-none transition-opacity duration-700 z-0 ${
          hoveredBackdrop ? 'opacity-25' : 'opacity-0'
        }`}
        style={{
          backgroundImage: hoveredBackdrop ? `url(${getSafeImageUrl(hoveredBackdrop)})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(30px) brightness(0.6)',
        }}
      />

      {/* Film Grain & Subtle Glow Layer */}
      <div className="fixed inset-0 film-grain pointer-events-none z-0 opacity-60" />
      <div className="fixed -top-40 -left-40 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed top-1/2 -right-40 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Header Floating Glass Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pt-4 relative z-10">
        {activeTab === 'home' && <HomePage />}
        {activeTab === 'explore' && <ExplorePage />}
        {activeTab === 'watchlist' && <WatchlistPage />}
        {activeTab === 'collections' && <CollectionsPage />}
        {activeTab === 'compare' && <ComparePage />}
        {activeTab === 'profile' && <ProfilePage />}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 bg-cinematic-950/80 text-center text-xs text-cinematic-400 space-y-2">
        <div className="flex items-center justify-center gap-2 font-display font-bold text-sm text-white">
          <span>CINE<span className="text-gold-500">VAULT</span> 2.0</span>
        </div>
        <p>"Your next favorite movie is waiting."</p>
        <p className="text-[11px] text-cinematic-500">
          Powered by TMDB API & local cinematic cache. Built with React & TypeScript.
        </p>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <MobileNavbar />

      {/* Global Interactive Modals & Toast Overlays */}
      <CommandSearch />
      <SurpriseMeModal />
      <TrailerPlayerModal />
      <MovieDetailsModal />
      <FilterDrawer />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
