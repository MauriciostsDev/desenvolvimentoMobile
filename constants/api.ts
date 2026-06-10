// Obtenha sua chave gratuita em: https://www.omdbapi.com/apikey.aspx
export const API_KEY = 'SUA_API_KEY';
export const API_BASE = `http://www.omdbapi.com/?apikey=${API_KEY}`;

export interface MovieDetail {
  Title: string;
  Year: string;
  Genre: string;
  Director: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
  Runtime: string;
  Response: string;
  Error?: string;
}

export interface MovieSummary {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

export interface SearchResult {
  Search: MovieSummary[];
  totalResults: string;
  Response: string;
  Error?: string;
}

export async function getMovie(title: string): Promise<MovieDetail> {
  const res = await fetch(`${API_BASE}&t=${encodeURIComponent(title)}`);
  return res.json();
}

export async function searchMovies(title: string): Promise<SearchResult> {
  const res = await fetch(`${API_BASE}&s=${encodeURIComponent(title)}`);
  return res.json();
}
