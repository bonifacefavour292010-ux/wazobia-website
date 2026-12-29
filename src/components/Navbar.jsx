
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navbar">

        <Link to="/" className="brand" onClick={closeMenu}>
          <img
            src="/images/wazobia-logo.jpg"
            alt="WAZOBIA logo"
            className="brand-logo"
          />
          <span className="brand-name">
  WAZOBIA
  <small>ART & CULTURAL PERFORMANCES</small>
</span>
        </Link>

        <ul
          id="main-navigation"
          className={`nav-links ${menuOpen ? "open" : ""}`}
        >
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/about" onClick={closeMenu}>About Us</Link></li>
          <li><Link to="/services" onClick={closeMenu}>Services</Link></li>
          <li><Link to="/gallery" onClick={closeMenu}>Gallery</Link></li>
          <li>
            <Link
              to="/contact"
              className="contact-link"
              onClick={closeMenu}
            >
              Contact Us <span>↗</span>
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </nav>
    </header>
  );
}

export default Navbar;
