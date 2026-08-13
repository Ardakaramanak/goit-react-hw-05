import { Link } from "react-router-dom";
import css from "./NotFoundPage.module.css";

function NotFoundPage() {
  return (
    <main className={css.container}>
      <h1>404 - Page not found</h1>
      <p>The page you are looking for does not exist.</p>

      <Link to="/" className={css.link}>
        Go to Home
      </Link>
    </main>
  );
}

export default NotFoundPage;