export const getSafeImageUrl = (url: string | undefined | null): string => {
  if (!url) return 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80';
  if (url.includes('image.tmdb.org') && !url.includes('weserv.nl')) {
    return `https://images.weserv.nl/?url=${encodeURIComponent(url)}`;
  }
  return url;
};

export const getYouTubeEmbedUrl = (trailerIdOrUrl: string): string => {
  if (!trailerIdOrUrl) return 'https://www.youtube.com/embed/zSWdZVtXT7E?autoplay=1';
  
  // Extract ID if full URL passed
  let id = trailerIdOrUrl;
  if (trailerIdOrUrl.includes('youtube.com') || trailerIdOrUrl.includes('youtu.be')) {
    const match = trailerIdOrUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (match && match[1]) {
      id = match[1];
    }
  }
  return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
};

export const getYouTubeWatchUrl = (trailerIdOrUrl: string): string => {
  let id = trailerIdOrUrl || 'zSWdZVtXT7E';
  if (trailerIdOrUrl.includes('youtube.com') || trailerIdOrUrl.includes('youtu.be')) {
    const match = trailerIdOrUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (match && match[1]) {
      id = match[1];
    }
  }
  return `https://www.youtube.com/watch?v=${id}`;
};
