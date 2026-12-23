import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, PanelLeft } from "lucide-react";

import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import UserAvatar from "./UserAvatar.jsx";
import { scrollToSection } from "../lib/scroll.js";

const LINKS = [
  { key: "top", label: "Discover", to: "/" },
  { key: "features", label: "Architecture", to: "/#features" },
  { key: "prompt", label: "Prompt Lab", to: "/#prompt" },
  { key: "docs", label: "Documentation", to: "/documentation" },
];

export default function SiteHeader({ active, onOpenSettings }) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  const onLinkClick = (event, link) => {
    setMenuOpen(false);
    if (pathname === "/" && link.key !== "docs") {
      event.preventDefault();
      scrollToSection(link.key);
      window.history.replaceState(null, "", link.key === "top" ? "/" : `/#${link.key}`);
    }
  };

  return (
    <header className={`aura-site-nav ${menuOpen ? "is-open" : ""}`}>
      <div className="container nav-inner">
        <div className="nav-left">
          <Logo to="/" subtitle="Discover Overview" size="md" />
        </div>

        <nav className="nav-links" aria-label="Main Navigation">
          {LINKS.map((link) => (
            <Link
              key={link.key}
              to={link.to}
              className={`nav-link ${active === link.key ? "is-active" : ""}`}
              onClick={(e) => onLinkClick(e, link)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <Link to="/chat" className="btn btn-primary btn-sm desktop-only">
            Get Started <ArrowRight size={14} />
          </Link>
          <div className="avatar-wrapper" onClick={onOpenSettings} title="Preferences">
            <UserAvatar size={34} />
          </div>
          <button
            type="button"
            className="aura-icon-btn mobile-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="nav-mobile-dropdown container">
          {LINKS.map((link) => (
            <Link
              key={link.key}
              to={link.to}
              className={`nav-mobile-link ${active === link.key ? "is-active" : ""}`}
              onClick={(e) => onLinkClick(e, link)}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/chat" className="btn btn-primary btn-block">
            Get Started <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </header>
  );
}
