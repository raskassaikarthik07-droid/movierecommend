export interface Movie {
  id: string;
  title: string;
  tagline: string;
  year: number;
  releaseDate: string;
  rating: number; // 0-10 scale
  genres: string[];
  runtime: number; // minutes
  poster: string;
  backdrop: string;
  stills?: string[];
  description: string;
  director: string;
  cast: string[];
  language: string;
  country: string;
  popularity: number;
  trailer: string; // YouTube video ID or full embed URL
  awards?: string;
  moods: string[];
  userRating?: number;
  watched?: boolean;
  watchlisted?: boolean;
  favorite?: boolean;
  matchScore?: number;
  matchReasons?: string[];
}

export interface CustomCollection {
  id: string;
  name: string;
  description: string;
  movieIds: string[];
  coverPoster?: string;
  createdAt: string;
  isPrivate?: boolean;
}

export interface UserProfile {
  username: string;
  avatar: string;
  title: string; // e.g. "THE EXPLORER"
  bio: string;
  favoriteGenres: string[];
  favoriteDirectors: string[];
  joinedDate: string;
}

export interface ActivityItem {
  id: string;
  type: 'watchlist_add' | 'watched' | 'rated' | 'collection_created' | 'achievement_unlocked';
  movieTitle?: string;
  movieId?: string;
  detail: string;
  timestamp: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress?: { current: number; total: number };
}

export interface FilterState {
  searchQuery: string;
  genre: string;
  yearRange: [number, number];
  ratingMin: number;
  runtimeMax: number;
  language: string;
  sortBy: 'popularity' | 'rating' | 'releaseDate' | 'title';
  watchedOnly?: boolean;
  watchlistedOnly?: boolean;
  favoritesOnly?: boolean;
}

export type ActiveTab = 'home' | 'explore' | 'watchlist' | 'collections' | 'compare' | 'profile';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'favorite' | 'rating';
  message: string;
}
