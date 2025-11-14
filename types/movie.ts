export interface Movie {
  id: number;
  title: string;
  name?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  overview?: string;
  release_date?: string;
  genres?: { id: number; name: string }[];
}
