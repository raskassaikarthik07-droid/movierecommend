import { Movie } from '../types';
import { MOCK_MOVIES } from '../data/mockMovies';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

// Helper to construct TMDB image URLs
export const getTmdbImageUrl = (path: string | null, size: 'w500' | 'w780' | 'original' = 'w780'): string => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
};

// Transform raw TMDB movie object to our app's Movie model
const transformTmdbMovie = (tmdbMovie: any): Movie => {
  const genreNames = tmdbMovie.genres 
    ? tmdbMovie.genres.map((g: any) => g.name)
    : (tmdbMovie.genre_ids ? getGenreNamesByIds(tmdbMovie.genre_ids) : ['Drama']);

  return {
    id: String(tmdbMovie.id),
    title: tmdbMovie.title || tmdbMovie.original_title || 'Untitled',
    tagline: tmdbMovie.tagline || 'Experience the cinema.',
    year: tmdbMovie.release_date ? new Date(tmdbMovie.release_date).getFullYear() : 2024,
    releaseDate: tmdbMovie.release_date || '2024-01-01',
    rating: tmdbMovie.vote_average ? Number(tmdbMovie.vote_average.toFixed(1)) : 8.0,
    genres: genreNames,
    runtime: tmdbMovie.runtime || 120,
    poster: tmdbMovie.poster_path ? getTmdbImageUrl(tmdbMovie.poster_path, 'w780') : 'https://image.tmdb.org/t/p/w780/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop: tmdbMovie.backdrop_path ? getTmdbImageUrl(tmdbMovie.backdrop_path, 'original') : 'https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo6LEuPJevZzB.jpg',
    description: tmdbMovie.overview || 'No overview available.',
    director: tmdbMovie.credits?.crew?.find((c: any) => c.job === 'Director')?.name || 'Renowned Director',
    cast: tmdbMovie.credits?.cast?.slice(0, 5).map((c: any) => c.name) || ['Lead Actor', 'Supporting Actor'],
    language: tmdbMovie.original_language ? tmdbMovie.original_language.toUpperCase() : 'English',
    country: tmdbMovie.production_countries?.[0]?.name || 'United States',
    popularity: tmdbMovie.popularity || 85.0,
    trailer: tmdbMovie.videos?.results?.find((v: any) => v.type === 'Trailer')?.key || 'zSWdZVtXT7E',
    awards: tmdbMovie.vote_count > 1000 ? 'Critically Acclaimed Global Favorite' : 'Official Selection',
    moods: deriveMoodsFromGenres(genreNames),
  };
};

const GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

const getGenreNamesByIds = (ids: number[]): string[] => {
  return ids.map(id => GENRE_MAP[id] || 'Cinema').filter(Boolean);
};

const deriveMoodsFromGenres = (genres: string[]): string[] => {
  const moods: string[] = [];
  if (genres.includes('Action') || genres.includes('Adventure')) moods.push('Adrenaline');
  if (genres.includes('Sci-Fi') || genres.includes('Mystery') || genres.includes('Drama')) moods.push('Make Me Think');
  if (genres.includes('Comedy')) moods.push('Funny');
  if (genres.includes('Romance')) moods.push('Romantic');
  if (genres.includes('Horror') || genres.includes('Thriller')) moods.push('Scary');
  if (genres.includes('Animation') || genres.includes('Fantasy')) moods.push('Escape Reality');
  if (moods.length === 0) moods.push('Emotional', 'Relaxed');
  return Array.from(new Set(moods));
};

export const movieService = {
  async getTrendingMovies(): Promise<Movie[]> {
    if (!TMDB_API_KEY) return MOCK_MOVIES.slice(0, 10);
    try {
      const res = await fetch(`${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}`);
      if (!res.ok) throw new Error('API failed');
      const data = await res.json();
      return data.results.map(transformTmdbMovie);
    } catch {
      return MOCK_MOVIES.slice(0, 10);
    }
  },

  async getPopularMovies(): Promise<Movie[]> {
    if (!TMDB_API_KEY) return MOCK_MOVIES;
    try {
      const res = await fetch(`${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}`);
      if (!res.ok) throw new Error('API failed');
      const data = await res.json();
      return data.results.map(transformTmdbMovie);
    } catch {
      return MOCK_MOVIES;
    }
  },

  async getTopRatedMovies(): Promise<Movie[]> {
    if (!TMDB_API_KEY) return [...MOCK_MOVIES].sort((a, b) => b.rating - a.rating);
    try {
      const res = await fetch(`${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}`);
      if (!res.ok) throw new Error('API failed');
      const data = await res.json();
      return data.results.map(transformTmdbMovie);
    } catch {
      return [...MOCK_MOVIES].sort((a, b) => b.rating - a.rating);
    }
  },

  async searchMovies(query: string): Promise<Movie[]> {
    if (!query.trim()) return MOCK_MOVIES;
    if (!TMDB_API_KEY) {
      const q = query.toLowerCase();
      return MOCK_MOVIES.filter(
        m => m.title.toLowerCase().includes(q) ||
             m.director.toLowerCase().includes(q) ||
             m.cast.some(c => c.toLowerCase().includes(q)) ||
             m.genres.some(g => g.toLowerCase().includes(q))
      );
    }
    try {
      const res = await fetch(`${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error('API failed');
      const data = await res.json();
      return data.results.map(transformTmdbMovie);
    } catch {
      const q = query.toLowerCase();
      return MOCK_MOVIES.filter(m => m.title.toLowerCase().includes(q));
    }
  },

  async getMovieDetails(id: string): Promise<Movie | null> {
    const local = MOCK_MOVIES.find(m => m.id === id);
    if (!TMDB_API_KEY) return local || MOCK_MOVIES[0];
    try {
      const res = await fetch(`${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}&append_to_response=credits,videos`);
      if (!res.ok) return local || MOCK_MOVIES[0];
      const data = await res.json();
      return transformTmdbMovie(data);
    } catch {
      return local || MOCK_MOVIES[0];
    }
  }
};
