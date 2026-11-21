import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FolderHeart, Plus, Trash2, Film, X } from 'lucide-react';
import { MovieCard } from '../components/MovieCard';
import { getSafeImageUrl } from '../utils/imageUtils';

export const CollectionsPage: React.FC = () => {
  const { 
    collections, 
    movies, 
    createCollection, 
    deleteCollection, 
    setActiveTab 
  } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createCollection(name.trim(), description.trim(), []);
    setName('');
    setDescription('');
    setIsModalOpen(false);
  };

  const selectedCollection = collections.find(c => c.id === activeCollectionId);
  const collectionMovies = selectedCollection
    ? movies.filter(m => selectedCollection.movieIds.includes(m.id))
    : [];

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest mb-2">
            <FolderHeart className="w-3.5 h-3.5" />
            <span>CURATED UNIVERSES</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Movie Collections
          </h1>
          <p className="text-cinematic-300 text-sm mt-1">
            Build and organize custom film collections for weekend marathons.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-gold-400 to-amber-500 text-cinematic-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-glow-gold hover:scale-105 transition-transform shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Create Collection</span>
        </button>
      </div>

      {/* Selected Collection Detailed View */}
      {selectedCollection ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between p-6 rounded-3xl bg-cinematic-900 border border-white/10 glass-panel">
            <div>
              <button
                onClick={() => setActiveCollectionId(null)}
                className="text-xs font-semibold text-gold-400 hover:underline mb-2 block"
              >
                ← Back to All Collections
              </button>
              <h2 className="font-display font-bold text-2xl text-white">{selectedCollection.name}</h2>
              <p className="text-xs text-cinematic-300 mt-1">{selectedCollection.description}</p>
            </div>

            <button
              onClick={() => {
                deleteCollection(selectedCollection.id);
                setActiveCollectionId(null);
              }}
              className="p-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/40 text-xs font-bold flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete</span>
            </button>
          </div>

          {collectionMovies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-4 md:gap-6">
              {collectionMovies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center space-y-3 bg-cinematic-900/60 rounded-3xl border border-white/10">
              <Film className="w-10 h-10 text-cinematic-600 mx-auto" />
              <p className="text-sm font-semibold text-white">This collection is empty</p>
              <p className="text-xs text-cinematic-400">Explore movies and add them to this collection!</p>
            </div>
          )}
        </div>
      ) : (
        /* Collections Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {collections.map(col => {
            const colMovies = movies.filter(m => col.movieIds.includes(m.id)).slice(0, 4);

            return (
              <div
                key={col.id}
                onClick={() => setActiveCollectionId(col.id)}
                className="group p-5 rounded-3xl bg-cinematic-900 border border-white/10 hover:border-gold-500/50 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer space-y-4 glass-card"
              >
                {/* 4-Poster Collage Preview */}
                <div className="grid grid-cols-2 gap-1.5 aspect-video w-full rounded-2xl overflow-hidden bg-cinematic-950 border border-white/5 p-1">
                  {colMovies.length > 0 ? (
                    colMovies.map(m => (
                      <img
                        key={m.id}
                        src={getSafeImageUrl(m.poster)}
                        alt={m.title}
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                        className="w-full h-full object-cover rounded bg-cinematic-900"
                      />
                    ))
                  ) : (
                    <div className="col-span-2 flex items-center justify-center text-cinematic-600">
                      <Film className="w-8 h-8" />
                    </div>
                  )}
                </div>

                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-gold-400 transition-colors">
                      {col.name}
                    </h3>
                    <p className="text-xs text-cinematic-400 line-clamp-1 mt-0.5">
                      {col.description || 'No description provided.'}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-cinematic-300 font-bold text-[10px] shrink-0">
                    {col.movieIds.length} MOVIES
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Collection Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cinematic-950/85 backdrop-blur-xl animate-fade-in">
          <form
            onSubmit={handleCreate}
            className="w-full max-w-md bg-cinematic-900 border border-white/15 rounded-3xl p-6 md:p-8 space-y-5 shadow-2xl glass-panel animate-slide-up"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-display font-bold text-lg text-white">Create New Collection</h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-cinematic-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase font-bold text-cinematic-400">Collection Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Nolan Marathon, Sci-Fi Essentials"
                className="w-full px-4 py-3 rounded-xl bg-cinematic-950 border border-white/10 text-white placeholder-cinematic-400 outline-none focus:border-gold-500/60 text-sm font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase font-bold text-cinematic-400">Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Brief description of this movie list..."
                className="w-full px-4 py-3 rounded-xl bg-cinematic-950 border border-white/10 text-white placeholder-cinematic-400 outline-none focus:border-gold-500/60 text-sm font-medium"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 rounded-xl bg-white/10 text-white text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl bg-gold-500 text-cinematic-950 font-bold text-xs shadow-glow-gold"
              >
                Create Collection
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
