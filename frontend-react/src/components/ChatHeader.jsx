import { useState } from "react";
import {
  Menu,
  ChevronDown,
  Sparkles,
  Share2,
  Maximize2,
  Bell,
  Sliders,
  Zap,
  Brain,
  Plus,
  Clock,
  RotateCcw,
  Check,
  PanelLeftOpen,
  PanelLeftClose,
} from "lucide-react";

import Logo from "./Logo.jsx";
import InfinityIcon from "./InfinityIcon.jsx";
import UserAvatar from "./UserAvatar.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function ChatHeader({
  title = "Distributed Consensus & Raft",
  isNewChat = false,
  sidebarHidden,
  onToggleSidebar,
  onOpenMenu,
  onNewChat,
  onOpenHistory,
  onOpenSettings,
  onExport,
}) {
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Workspace");
  const [copiedShare, setCopiedShare] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <header className="stitch-chat-header-root">
      {/* =========================================================
          Desktop Top Bar (Matches Images 4 & 5)
          ========================================================= */}
      <div className="desktop-top-header desktop-only">
        <div className="top-left-cell">
          {onToggleSidebar && (
            <button
              type="button"
              className="aura-icon-btn sb-toggle-btn"
              onClick={onToggleSidebar}
              title={sidebarHidden ? "Show sidebar" : "Hide sidebar"}
              aria-label="Toggle sidebar"
            >
              {sidebarHidden ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
          )}

          {/* Model dropdown badge */}
          <div className="model-select-wrapper">
            <button
              type="button"
              className="model-pill-trigger"
              onClick={() => setModelDropdownOpen((v) => !v)}
            >
              <InfinityIcon size={16} />
              <span className="model-name-text">Aura Ultra ∞ <span className="text-cyan">v2.5</span></span>
              <ChevronDown size={14} className="chevron-icon" />
            </button>
            <span className="model-speed-stats">⚡ 142ms · 99.8% precision</span>
          </div>
        </div>

        {/* Center Workspace Tabs */}
        <nav className="desktop-workspace-tabs" aria-label="Workspace tabs">
          {["Workspace", "Reasoning Tree", "Memory Vault", "API Playground"].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`ws-tab-btn ${activeTab === tab ? "is-active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* Right Action Icons */}
        <div className="top-right-cell">
          <ThemeToggle className="aura-icon-btn theme-toggle-btn" size={16} />
          <button
            type="button"
            className="aura-icon-btn"
            onClick={handleShare}
            title={copiedShare ? "Link copied!" : "Share Workspace"}
          >
            {copiedShare ? <Check size={16} className="text-cyan" /> : <Share2 size={16} />}
          </button>
          <button type="button" className="aura-icon-btn" title="System Notifications">
            <Bell size={16} />
          </button>
          <button
            type="button"
            className="aura-icon-btn"
            onClick={() => {
              if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
              else document.exitFullscreen?.();
            }}
            title="Fullscreen"
          >
            <Maximize2 size={16} />
          </button>
          <div className="header-avatar-wrap" onClick={onOpenSettings} title="Dr. Elena Rostova - Preferences">
            <UserAvatar size={30} status="online" />
          </div>
        </div>
      </div>

      {/* =========================================================
          Mobile Header (Matches Mobile Images 2 & 3)
          ========================================================= */}
      <div className="mobile-header-bar mobile-only">
        <div className="mobile-header-main-row">
          <div className="mobile-left-group">
            <button
              type="button"
              className="aura-icon-btn mobile-hamburger"
              onClick={onOpenMenu}
              aria-label="Open threads menu"
            >
              <Menu size={20} />
            </button>
            <Logo to="/chat" size="sm" />
          </div>
          <div className="mobile-right-group">
            <ThemeToggle className="aura-icon-btn mobile-theme-toggle-btn" size={18} />
            <div className="mobile-avatar-wrap" onClick={onOpenSettings} title="Preferences">
              <UserAvatar size={32} status="online" />
            </div>
          </div>
        </div>

        {/* Mobile Subheader Row */}
        {isNewChat ? (
          /* Mobile Welcome Subheader (Image 2) */
          <div className="mobile-welcome-subbar">
            <div className="mobile-model-chip">
              <Zap size={13} className="text-cyan" />
              <span>Aura Ultra ∞</span>
              <span className="chip-ver-tag">v2.5 ▾</span>
            </div>
            <div className="mobile-subbar-actions">
              <button
                type="button"
                className="mobile-history-chip"
                onClick={onOpenHistory}
                title="Recent threads"
              >
                <Clock size={13} />
                <span className="history-badge">12</span>
              </button>
              <button
                type="button"
                className="mobile-new-chat-btn"
                onClick={onNewChat}
                title="Start new session"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        ) : (
          /* Mobile Active Conversation Header (Image 3) */
          <div className="mobile-active-subbar">
            <div className="mobile-title-block">
              <div className="active-title-row">
                <Clock size={13} className="title-clock-icon" />
                <span className="active-session-title">{title}</span>
                <span className="pencil-icon">✏</span>
              </div>
              <span className="active-meta-text">● AURA ULTRA ∞ · 142MS · 4.8K TOKENS</span>
            </div>
            <div className="mobile-active-actions">
              <button type="button" className="aura-icon-btn" onClick={handleShare} title="Share session">
                <Share2 size={16} />
              </button>
              <button type="button" className="aura-icon-btn" onClick={onNewChat} title="Regenerate / New">
                <RotateCcw size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
