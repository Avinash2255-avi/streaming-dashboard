const BASE = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

async function fetchFromTMDB(path: string) {
  if (!API_KEY) throw new Error('TMDB_API_KEY not set in environment variables');
  const res = await fetch(`${BASE}${path}&api_key=${API_KEY}`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`TMDB fetch failed: ${res.status} ${text}`);
  }
  return res.json();
}

export async function fetchPopular() {
  return fetchFromTMDB('/movie/popular?language=en-US&page=1');
}

export async function fetchNowPlaying() {
  return fetchFromTMDB('/movie/now_playing?language=en-US&page=1');
}

export async function fetchTopRated() {
  return fetchFromTMDB('/movie/top_rated?language=en-US&page=1');
}

export async function fetchMovieById(id: string) {
  return fetchFromTMDB(`/movie/${id}?language=en-US`);
}
