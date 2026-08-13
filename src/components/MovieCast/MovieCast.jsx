import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieCast } from "../../services/tmdb-api.js";
import css from "./MovieCast.module.css";

function MovieCast() {
  const { movieId } = useParams();

  const [cast, setCast] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getMovieCast() {
      try {
        setIsLoading(true);
        setError(false);

        const data = await fetchMovieCast(movieId);
        setCast(data);
      } catch (error) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    }

    getMovieCast();
  }, [movieId]);

  if (isLoading) {
    return <p>Loading cast...</p>;
  }

  if (error) {
    return <p>Something went wrong while loading cast.</p>;
  }

  if (cast.length === 0) {
    return <p>We don't have any cast information for this movie.</p>;
  }

  return (
    <ul className={css.list}>
      {cast.map((actor) => {
        const profileUrl = actor.profile_path
          ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
          : null;

        return (
          <li key={actor.cast_id ?? actor.id} className={css.item}>
            {profileUrl ? (
              <img
                src={profileUrl}
                alt={actor.name}
                className={css.image}
              />
            ) : (
              <div className={css.noImage}>No photo</div>
            )}

            <p className={css.name}>{actor.name}</p>
            <p>Character: {actor.character || "Unknown"}</p>
          </li>
        );
      })}
    </ul>
  );
}

export default MovieCast;