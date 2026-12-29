
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">

      <div className="footer-main">

        {/* BRAND */}
        <div className="footer-brand">
          <img
            src="/images/wazobia-logo.jpg"
            alt="WAZOBIA Cultural Arts"
            className="footer-logo"
          />

          <h2>
            WAZOBIA<span>.</span>
          </h2>

          <p>
            Preserving African heritage through music, dance,
            storytelling, cultural education, and unforgettable
            artistic experiences.
          </p>

          <span className="footer-tagline">
            OUR CULTURE. OUR IDENTITY. OUR STORY.
          </span>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h3>Explore</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>

          <a href="tel:+2348038255479">
            +234 803 825 5479
          </a>

          <a href="tel:+2348063536329">
            +234 806 353 6329
          </a>

          <a href="mailto:wazobiacultural2009@gmail.com">
            wazobiacultural2009@gmail.com
          </a>

          <p>
            NIKE ART GALLERY, By MRS Filling Station,
            Km 7.5, Piwoyi, Abuja
          </p>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <p>
          © {currentYear} WAZOBIA Cultural Arts.
          All rights reserved.
        </p>

        <span>
          Celebrating Africa Through Art <span className="footer-gold">✦</span>
        </span>
      </div>

    </footer>
  );
}

export default Footer;
