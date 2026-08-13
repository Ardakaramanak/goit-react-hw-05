import { useEffect, useState } from "react";
import MovieList from "../../components/MovieList/MovieList.jsx";
import { fetchTrendingMovies } from "../../services/tmdb-api.js";
import css from "./HomePage.module.css";

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getTrendingMovies() {
      try {
        setIsLoading(true);
        setError(false);

        const data = await fetchTrendingMovies();
        setMovies(data);
      } catch (error) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    }

    getTrendingMovies();
  }, []);

  return (
    <main className={css.container}>
      <h1>Trending Today</h1>

      {isLoading && <p>Loading...</p>}

      {error && <p>Something went wrong. Please try again.</p>}

      {movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
}

export default HomePage;