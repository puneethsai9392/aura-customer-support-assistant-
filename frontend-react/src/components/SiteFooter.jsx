import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

export default function SiteFooter() {
  return (
    <footer className="aura-site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-col">
          <Logo size="md" />
          <p className="footer-tagline">
            Continuous intelligence for structured clarity over chaotic streams.
          </p>
        </div>
        <div className="footer-nav-links">
          <Link to="/">About</Link>
          <Link to="/#features">Architecture</Link>
          <Link to="/documentation">Privacy</Link>
          <Link to="/documentation">Terms</Link>
          <Link to="/documentation">Security</Link>
          <Link to="/chat">Contact</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2025 Aura Intelligence Corp. Designed for clarity.</span>
        <span className="footer-version">v3.4 Active · Continuous Intelligence</span>
      </div>
    </footer>
  );
}
