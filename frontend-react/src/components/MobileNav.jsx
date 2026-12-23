import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutGrid, Sparkles, Clock, Settings } from "lucide-react";
import InfinityIcon from "./InfinityIcon.jsx";

export default function MobileNav({
  onOpenHistory,
  onOpenSettings,
  activeTab = null,
}) {
  const location = useLocation();
  const isLanding = location.pathname === "/";
  const isChat = location.pathname.startsWith("/chat");

  const currentTab = activeTab ?? (isLanding ? "overview" : isChat ? "chat" : "");

  return (
    <nav className="stitch-mobile-bottom-nav" aria-label="Mobile Navigation">
      <div className="mobile-bottom-nav-inner">
        <Link
          to="/"
          className={`mobile-nav-item ${currentTab === "overview" ? "is-active" : ""}`}
        >
          <span className="mobile-nav-icon">
            <LayoutGrid size={19} />
          </span>
          <span className="mobile-nav-label">OVERVIEW</span>
        </Link>

        <Link
          to="/chat"
          className={`mobile-nav-item ${currentTab === "chat" ? "is-active" : ""}`}
        >
          <span className="mobile-nav-icon">
            <InfinityIcon size={20} glow={currentTab === "chat"} />
          </span>
          <span className="mobile-nav-label">CHAT</span>
        </Link>

        <button
          type="button"
          className={`mobile-nav-item ${currentTab === "history" ? "is-active" : ""}`}
          onClick={onOpenHistory}
        >
          <span className="mobile-nav-icon">
            <Clock size={19} />
          </span>
          <span className="mobile-nav-label">HISTORY</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-item ${currentTab === "settings" ? "is-active" : ""}`}
          onClick={onOpenSettings}
        >
          <span className="mobile-nav-icon">
            <Settings size={19} />
          </span>
          <span className="mobile-nav-label">SETTINGS</span>
        </button>
      </div>
    </nav>
  );
}
