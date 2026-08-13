import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useParams,
} from "react-router-dom";
import { fetchMovieDetails } from "../../services/tmdb-api.js";
import css from "./MovieDetailsPage.module.css";

function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();

  const backLinkRef = useRef(location.state?.from ?? "/movies");

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getMovieDetails() {
      try {
        setIsLoading(true);
        setError(false);

        const data = await fetchMovieDetails(movieId);
        setMovie(data);
      } catch (error) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    }

    getMovieDetails();
  }, [movieId]);

  if (isLoading) {
    return <p className={css.message}>Loading...</p>;
  }

  if (error) {
    return (
      <p className={css.message}>
        Something went wrong. Please try again.
      </p>
    );
  }

  if (!movie) {
    return null;
  }

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const userScore = Math.round(movie.vote_average * 10);

  return (
    <main className={css.container}>
      <Link to={backLinkRef.current} className={css.backLink}>
        Go back
      </Link>

      <div className={css.movieInfo}>
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className={css.poster}
          />
        ) : (
          <div className={css.noPoster}>No poster available</div>
        )}

        <div>
          <h1>
            {movie.title}{" "}
            {movie.release_date && (
              <span>
                ({movie.release_date.slice(0, 4)})
              </span>
            )}
          </h1>

          <p>User score: {userScore}%</p>

          <h2>Overview</h2>
          <p>{movie.overview || "No overview available."}</p>

          <h2>Genres</h2>
          <p>
            {movie.genres?.length > 0
              ? movie.genres.map((genre) => genre.name).join(", ")
              : "No genre information."}
          </p>
        </div>
      </div>

      <div className={css.additional}>
        <h2>Additional information</h2>

        <nav className={css.nav}>
          <NavLink to="cast" className={css.link}>
            Cast
          </NavLink>

          <NavLink to="reviews" className={css.link}>
            Reviews
          </NavLink>
        </nav>
      </div>

      <Outlet />
    </main>
  );
}

export default MovieDetailsPage;