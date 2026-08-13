import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Movie, CustomCollection, UserProfile, Achievement, ActivityItem, FilterState, ActiveTab, ToastMessage } from '../types';
import { MOCK_MOVIES } from '../data/mockMovies';
import { movieService } from '../services/movieService';

interface AppContextType {
  movies: Movie[];
  loading: boolean;
  watchlist: string[];
  favorites: string[];
  watched: string[];
  userRatings: Record<string, number>;
  collections: CustomCollection[];
  userProfile: UserProfile;
  achievements: Achievement[];
  activity: ActivityItem[];
  hoveredBackdrop: string | null;
  setHoveredBackdrop: (backdrop: string | null) => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedMovie: Movie | null;
  setSelectedMovie: (movie: Movie | null) => void;
  selectedTrailerUrl: string | null;
  setSelectedTrailerUrl: (url: string | null) => void;
  isSurpriseMeOpen: boolean;
  setIsSurpriseMeOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isFilterOpen: boolean;
  setIsFilterOpen: (open: boolean) => void;
  compareMovieIds: string[];
  addToCompare: (id: string) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  toasts: ToastMessage[];
  addToast: (message: string, type?: ToastMessage['type']) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  toggleWatchlist: (id: string) => void;
  toggleFavorite: (id: string) => void;
  toggleWatched: (id: string) => void;
  rateMovie: (id: string, rating: number) => void;
  createCollection: (name: string, description: string, movieIds?: string[]) => void;
  deleteCollection: (id: string) => void;
  addMovieToCollection: (collectionId: string, movieId: string) => void;
  removeMovieFromCollection: (collectionId: string, movieId: string) => void;
}

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  genre: 'All',
  yearRange: [1970, 2025],
  ratingMin: 0,
  runtimeMax: 240,
  language: 'All',
  sortBy: 'popularity',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [movies, setMovies] = useState<Movie[]>(MOCK_MOVIES);
  const [loading, setLoading] = useState<boolean>(false);

  // Local Storage State Persistent Sync
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('cv_watchlist');
    return saved ? JSON.parse(saved) : ['157336', '693134', '414906'];
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('cv_favorites');
    return saved ? JSON.parse(saved) : ['157336', '872585'];
  });

  const [watched, setWatched] = useState<string[]>(() => {
    const saved = localStorage.getItem('cv_watched');
    return saved ? JSON.parse(saved) : ['27205', '155', '680'];
  });

  const [userRatings, setUserRatings] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('cv_ratings');
    return saved ? JSON.parse(saved) : { '157336': 10, '27205': 9 };
  });

  const [collections, setCollections] = useState<CustomCollection[]>(() => {
    const saved = localStorage.getItem('cv_collections');
    return saved ? JSON.parse(saved) : [
      {
        id: 'c1',
        name: 'Nolan Masterpieces',
        description: 'Mind-bending cinema from Christopher Nolan.',
        movieIds: ['157336', '27205', '872585', '155', '1124'],
        createdAt: '2026-08-01',
      },
      {
        id: 'c2',
        name: 'Late Night Sci-Fi',
        description: 'Atmospheric dystopias and outer space journeys.',
        movieIds: ['693134', '335984', '329865', '603'],
        createdAt: '2026-08-05',
      }
    ];
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('cv_theme');
    return (saved as 'dark' | 'light') || 'dark';
  });

  const [hoveredBackdrop, setHoveredBackdrop] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedTrailerUrl, setSelectedTrailerUrl] = useState<string | null>(null);
  const [isSurpriseMeOpen, setIsSurpriseMeOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [compareMovieIds, setCompareMovieIds] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Profile and Achievements
  const [userProfile] = useState<UserProfile>({
    username: 'CinephileZero',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    title: 'THE EXPLORER',
    bio: 'Avid film watcher, sci-fi enthusiast, and late-night cinema explorer.',
    favoriteGenres: ['Sci-Fi', 'Drama', 'Thriller'],
    favoriteDirectors: ['Christopher Nolan', 'Denis Villeneuve', 'David Fincher'],
    joinedDate: 'August 2026',
  });

  const [activity, setActivity] = useState<ActivityItem[]>([
    { id: 'a1', type: 'watchlist_add', movieTitle: 'Dune: Part Two', detail: 'Saved to Watchlist', timestamp: '2 hours ago' },
    { id: 'a2', type: 'rated', movieTitle: 'Interstellar', detail: 'Rated ★ 10/10', timestamp: 'Yesterday' },
    { id: 'a3', type: 'collection_created', detail: 'Created collection "Nolan Masterpieces"', timestamp: '3 days ago' },
  ]);

  const achievements: Achievement[] = [
    { id: 'ach1', title: 'Movie Buff', description: 'Watch 5 or more movies', icon: '🎬', unlocked: watched.length >= 5, progress: { current: watched.length, total: 5 } },
    { id: 'ach2', title: 'Sci-Fi Explorer', description: 'Save 3 Sci-Fi masterpieces', icon: '🚀', unlocked: true },
    { id: 'ach3', title: 'Night Owl', description: 'Browse CineVault past midnight', icon: '🦉', unlocked: true },
    { id: 'ach4', title: 'Curator', description: 'Create 2 custom collections', icon: '🎞️', unlocked: collections.length >= 2, progress: { current: collections.length, total: 2 } },
    { id: 'ach5', title: 'Critic', description: 'Rate at least 3 movies', icon: '⭐', unlocked: Object.keys(userRatings).length >= 3, progress: { current: Object.keys(userRatings).length, total: 3 } }
  ];

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('cv_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('cv_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('cv_watched', JSON.stringify(watched));
  }, [watched]);

  useEffect(() => {
    localStorage.setItem('cv_ratings', JSON.stringify(userRatings));
  }, [userRatings]);

  useEffect(() => {
    localStorage.setItem('cv_collections', JSON.stringify(collections));
  }, [collections]);

  useEffect(() => {
    localStorage.setItem('cv_theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  }, [theme]);

  // Load initial movies from service
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const trending = await movieService.getTrendingMovies();
        if (trending && trending.length > 0) {
          // Merge with mock to guarantee 30+ items
          const map = new Map<string, Movie>();
          MOCK_MOVIES.forEach(m => map.set(m.id, m));
          trending.forEach(m => map.set(m.id, m));
          setMovies(Array.from(map.values()));
        }
      } catch {
        setMovies(MOCK_MOVIES);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const addToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3200);
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleWatchlist = (id: string) => {
    const movie = movies.find(m => m.id === id);
    if (watchlist.includes(id)) {
      setWatchlist(prev => prev.filter(item => item !== id));
      addToast(`Removed "${movie?.title || 'Movie'}" from Watchlist`, 'info');
    } else {
      setWatchlist(prev => [...prev, id]);
      addToast(`Added "${movie?.title || 'Movie'}" to Watchlist`, 'success');
      setActivity(prev => [
        { id: Date.now().toString(), type: 'watchlist_add', movieTitle: movie?.title, movieId: id, detail: 'Saved to Watchlist', timestamp: 'Just now' },
        ...prev
      ]);
    }
  };

  const toggleFavorite = (id: string) => {
    const movie = movies.find(m => m.id === id);
    if (favorites.includes(id)) {
      setFavorites(prev => prev.filter(item => item !== id));
      addToast(`Removed "${movie?.title || 'Movie'}" from Favorites`, 'info');
    } else {
      setFavorites(prev => [...prev, id]);
      addToast(`Added "${movie?.title || 'Movie'}" to Favorites`, 'favorite');
    }
  };

  const toggleWatched = (id: string) => {
    const movie = movies.find(m => m.id === id);
    if (watched.includes(id)) {
      setWatched(prev => prev.filter(item => item !== id));
      addToast(`Marked "${movie?.title || 'Movie'}" as unwatched`, 'info');
    } else {
      setWatched(prev => [...prev, id]);
      addToast(`Marked "${movie?.title || 'Movie'}" as Watched ✓`, 'success');
    }
  };

  const rateMovie = (id: string, rating: number) => {
    const movie = movies.find(m => m.id === id);
    setUserRatings(prev => ({ ...prev, [id]: rating }));
    addToast(`Rated "${movie?.title || 'Movie'}" ★ ${rating}/10`, 'rating');
  };

  const createCollection = (name: string, description: string, movieIds: string[] = []) => {
    const newCollection: CustomCollection = {
      id: Date.now().toString(),
      name,
      description,
      movieIds,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCollections(prev => [newCollection, ...prev]);
    addToast(`Collection "${name}" created`, 'success');
  };

  const deleteCollection = (id: string) => {
    const target = collections.find(c => c.id === id);
    setCollections(prev => prev.filter(c => c.id !== id));
    addToast(`Collection "${target?.name || ''}" deleted`, 'info');
  };

  const addMovieToCollection = (collectionId: string, movieId: string) => {
    setCollections(prev => prev.map(c => {
      if (c.id === collectionId && !c.movieIds.includes(movieId)) {
        return { ...c, movieIds: [...c.movieIds, movieId] };
      }
      return c;
    }));
    addToast(`Added to collection`, 'success');
  };

  const removeMovieFromCollection = (collectionId: string, movieId: string) => {
    setCollections(prev => prev.map(c => {
      if (c.id === collectionId) {
        return { ...c, movieIds: c.movieIds.filter(id => id !== movieId) };
      }
      return c;
    }));
    addToast(`Removed from collection`, 'info');
  };

  const addToCompare = (id: string) => {
    if (compareMovieIds.length >= 3) {
      addToast('You can compare up to 3 movies at a time', 'info');
      return;
    }
    if (!compareMovieIds.includes(id)) {
      setCompareMovieIds(prev => [...prev, id]);
      addToast('Added movie to comparison', 'success');
    }
  };

  const removeFromCompare = (id: string) => {
    setCompareMovieIds(prev => prev.filter(i => i !== id));
  };

  const clearCompare = () => {
    setCompareMovieIds([]);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <AppContext.Provider
      value={{
        movies,
        loading,
        watchlist,
        favorites,
        watched,
        userRatings,
        collections,
        userProfile,
        achievements,
        activity,
        hoveredBackdrop,
        setHoveredBackdrop,
        activeTab,
        setActiveTab,
        selectedMovie,
        setSelectedMovie,
        selectedTrailerUrl,
        setSelectedTrailerUrl,
        isSurpriseMeOpen,
        setIsSurpriseMeOpen,
        isSearchOpen,
        setIsSearchOpen,
        isFilterOpen,
        setIsFilterOpen,
        compareMovieIds,
        addToCompare,
        removeFromCompare,
        clearCompare,
        filters,
        setFilters,
        resetFilters,
        toasts,
        addToast,
        theme,
        toggleTheme,
        toggleWatchlist,
        toggleFavorite,
        toggleWatched,
        rateMovie,
        createCollection,
        deleteCollection,
        addMovieToCollection,
        removeMovieFromCollection,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
