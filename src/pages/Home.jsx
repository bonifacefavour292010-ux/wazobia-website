
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            OUR CULTURE. OUR IDENTITY. OUR STORY.
          </p>

          <h1>
            Africa's Heritage,
            <span>Alive Through Art.</span>
          </h1>

          <p className="hero-description">
            Celebrating the beauty of Nigerian culture through
            traditional performances, music, dance, art and
            cultural education.
          </p>

          <div className="hero-actions">
            <Link to="/services" className="button button-primary">
              Discover WAZOBIA
            </Link>

            <Link to="/gallery" className="button button-outline">
              Explore Our Culture
            </Link>
          </div>

          <p className="hero-note">
            Preserving heritage. Inspiring generations.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Home;
