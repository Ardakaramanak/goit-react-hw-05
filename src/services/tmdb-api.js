import axios from "axios";

const API_URL = "https://api.themoviedb.org/3";
const ACCESS_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const options = {
  headers: {
    Authorization: `Bearer ${ACCESS_TOKEN}`,
  },
};
export async function fetchTrendingMovies() {
  const response = await axios.get(`${API_URL}/trending/movie/day`, options);
  return response.data.results;
}

export async function searchMovies(query) {
  const response = await axios.get(`${API_URL}/search/movie`, {
    ...options,
    params: {
      query,
      include_adult: false,
      language: "en-US",
      page: 1,
    },
  });

  return response.data.results;
}

export async function fetchMovieDetails(movieId) {
  const response = await axios.get(`${API_URL}/movie/${movieId}`, options);
  return response.data;
}

export async function fetchMovieCast(movieId) {
  const response = await axios.get(
    `${API_URL}/movie/${movieId}/credits`,
    options
  );

  return response.data.cast;
}

export async function fetchMovieReviews(movieId) {
  const response = await axios.get(
    `${API_URL}/movie/${movieId}/reviews`,
    options
  );

  return response.data.results;
}