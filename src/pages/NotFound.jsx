import { Link } from "react-router-dom";
import { FaExclamationTriangle, FaHome } from "react-icons/fa";

function NotFound() {
  return (
    <div className="not-found-page">

      <div className="not-found-card">

        <FaExclamationTriangle className="not-found-icon" />

        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          Sorry, the page you are looking for
          doesn't exist.
        </p>

        <Link
          to="/"
          className="not-found-btn"
        >
          <FaHome />
          Back to Home
        </Link>

      </div>

    </div>
  );
}

export default NotFound;