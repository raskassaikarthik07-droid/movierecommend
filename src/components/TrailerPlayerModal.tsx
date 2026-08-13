import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Maximize2, Volume2, VolumeX, Play, Pause, Film, ExternalLink } from 'lucide-react';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/imageUtils';

export const TrailerPlayerModal: React.FC = () => {
  const { selectedTrailerUrl, setSelectedTrailerUrl, movies } = useApp();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  if (!selectedTrailerUrl) return null;

  // Find corresponding movie if possible
  const movie = movies.find(m => m.trailer === selectedTrailerUrl);
  const embedUrl = getYouTubeEmbedUrl(selectedTrailerUrl);
  const watchUrl = getYouTubeWatchUrl(selectedTrailerUrl);

  const toggleFullscreen = () => {
    const el = document.getElementById('cinevault-trailer-container');
    if (el) {
      if (!document.fullscreenElement) {
        el.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-cinematic-950/95 backdrop-blur-2xl animate-fade-in">
      <div 
        id="cinevault-trailer-container"
        className="relative w-full max-w-5xl bg-cinematic-950 border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col aspect-video group"
      >
        {/* Header Bar */}
        <div className="absolute top-0 left-0 right-0 z-30 p-4 bg-gradient-to-b from-cinematic-950/90 to-transparent flex items-center justify-between text-white pointer-events-auto">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-gold-400" />
            <span className="font-display font-bold text-sm md:text-base truncate max-w-xs sm:max-w-md">
              {movie?.title || 'Official Trailer'} — CineVault Theater
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-cinematic-950 font-bold text-xs flex items-center gap-1.5 shadow-glow-gold transition-transform hover:scale-105"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setSelectedTrailerUrl(null)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Embed Frame */}
        <div className="relative w-full h-full bg-black flex items-center justify-center">
          <iframe
            src={embedUrl}
            title={movie?.title || 'Trailer'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-none"
          />
        </div>

        {/* Floating Custom Overlay Controls */}
        <div className="absolute bottom-0 left-0 right-0 z-30 p-4 bg-gradient-to-t from-cinematic-950/90 via-cinematic-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
            >
              {isPlaying ? <Pause className="w-4 h-4 text-gold-400" /> : <Play className="w-4 h-4 text-gold-400" />}
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-white" />}
            </button>

            <span className="text-xs font-mono text-cinematic-300 hidden sm:inline">
              Official HD 4K Cinema Audio
            </span>
          </div>

          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            title="Toggle Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
