import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link to="/" className="footer-brand">Boutigue</Link>
          <p>Elegance for every occasion.</p>
        </div>
        <nav aria-label="Footer navigation" className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/collection">Collections</Link>
          <Link to="/login">Account</Link>
        </nav>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Boutigue. All rights reserved.</div>
    </footer>
  );
}
