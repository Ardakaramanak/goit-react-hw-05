import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MovieList from "../../components/MovieList/MovieList.jsx";
import { searchMovies } from "../../services/tmdb-api.js";
import css from "./MoviesPage.module.css";

function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("query") ?? "";

  useEffect(() => {
    if (!query) {
      setMovies([]);
      return;
    }

    async function getMovies() {
      try {
        setIsLoading(true);
        setError(false);

        const data = await searchMovies(query);
        setMovies(data);
      } catch (error) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    }

    getMovies();
  }, [query]);

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const searchQuery = form.elements.query.value.trim();

    if (!searchQuery) {
      return;
    }

    setSearchParams({ query: searchQuery });
    form.reset();
  }

  return (
    <main className={css.container}>
      <form onSubmit={handleSubmit} className={css.form}>
        <input
          type="text"
          name="query"
          placeholder="Search movies..."
          className={css.input}
        />
        <button type="submit" className={css.button}>
          Search
        </button>
      </form>

      {isLoading && <p>Loading...</p>}

      {error && <p>Something went wrong. Please try again.</p>}

      {!isLoading && !error && query && movies.length === 0 && (
        <p>No movies found.</p>
      )}

      {movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
}

export default MoviesPage;