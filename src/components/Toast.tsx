import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle, Info, Heart, Star } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className="glass-panel pointer-events-auto px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-white/10 animate-slide-up bg-cinematic-900/90 text-white"
        >
          {toast.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />}
          {toast.type === 'favorite' && <Heart className="w-5 h-5 text-rose-500 fill-rose-500 shrink-0" />}
          {toast.type === 'rating' && <Star className="w-5 h-5 text-gold-500 fill-gold-500 shrink-0" />}
          {toast.type === 'info' && <Info className="w-5 h-5 text-cyan-400 shrink-0" />}
          
          <span className="text-sm font-medium tracking-wide">{toast.message}</span>
        </div>
      ))}
    </div>
  );
};
