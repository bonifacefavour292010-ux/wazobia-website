
import { Link, useNavigate } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="not-found-page">
      <div className="not-found-glow not-found-glow-one"></div>
      <div className="not-found-glow not-found-glow-two"></div>

      <section className="not-found-content">
        <div className="not-found-icon">
          ✧
        </div>

        <span className="not-found-eyebrow">
          LOST YOUR WAY?
        </span>

        <h1 className="not-found-number">
          4<span>0</span>4
        </h1>

        <h2 className="not-found-title">
          This Page Has <span>Wandered Off.</span>
        </h2>

        <p className="not-found-description">
          The page you're looking for may have been moved,
          removed, or never existed. But don't worry,
          there's still plenty of African culture to explore.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home-button">
            <span>⌂</span>
            Back to Home
          </Link>

          <button
            className="not-found-back-button"
            onClick={() => navigate(-1)}
          >
            <span>←</span>
            Go Back
          </button>
        </div>

        <div className="not-found-bottom">
          <span className="not-found-line"></span>
          <span>WAZOBIA ART & CULTURAL PERFORMANCES</span>
          <span className="not-found-line"></span>
        </div>
      </section>
    </main>
  );
}

export default NotFound;
