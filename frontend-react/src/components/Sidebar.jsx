import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import {
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
  Archive,
  PanelLeftClose,
  Sliders,
  Zap,
  GitBranch,
  MessageSquare,
  BarChart2,
} from "lucide-react";

import Logo from "./Logo.jsx";
import UserAvatar from "./UserAvatar.jsx";
import InfinityIcon from "./InfinityIcon.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { groupByDate } from "../lib/time.js";

const MENU_WIDTH = 172;

function ChatMenu({ anchor, onRename, onArchive, onDelete, onClose }) {
  const menuRef = useRef(null);
  const rect = anchor.getBoundingClientRect();
  const openUp = rect.bottom + 160 > window.innerHeight;
  const style = {
    top: openUp ? undefined : rect.bottom + 4,
    bottom: openUp ? window.innerHeight - rect.top + 4 : undefined,
    left: Math.max(8, Math.min(rect.right - MENU_WIDTH, window.innerWidth - MENU_WIDTH - 8)),
    width: MENU_WIDTH,
  };

  useEffect(() => {
    menuRef.current?.querySelector("button")?.focus();
    const onPointerDown = (e) => {
      if (!menuRef.current?.contains(e.target) && !anchor.contains(e.target)) onClose();
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        anchor.focus();
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("resize", onClose);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("resize", onClose);
    };
  }, [anchor, onClose]);

  return createPortal(
    <div ref={menuRef} className="aura-chat-menu" role="menu" style={style}>
      <button type="button" role="menuitem" onClick={onRename} className="menu-action-item">
        <Pencil size={13} /> Rename
      </button>
      <button type="button" role="menuitem" onClick={onArchive} className="menu-action-item">
        <Archive size={13} /> Archive
      </button>
      <div className="menu-separator" role="separator" />
      <button type="button" role="menuitem" className="menu-action-item is-danger" onClick={onDelete}>
        <Trash2 size={13} /> Delete
      </button>
    </div>,
    document.body
  );
}

function ChatRow({
  conversation,
  isActive,
  menuOpen,
  onOpenMenu,
  onCloseMenu,
  onNavigate,
  onRename,
  onArchive,
  onDelete,
}) {
  const [renaming, setRenaming] = useState(false);
  const [draft, setDraft] = useState(conversation.title);
  const moreRef = useRef(null);

  const startRename = () => {
    onCloseMenu();
    setDraft(conversation.title);
    setRenaming(true);
  };

  const finishRename = (save) => {
    setRenaming(false);
    const title = draft.trim().replace(/\s+/g, " ");
    if (save && title && title !== conversation.title) {
      onRename(conversation.session_id, title.slice(0, 100));
    }
  };

  if (renaming) {
    return (
      <div className="aura-sb-row is-renaming">
        <input
          className="aura-sb-rename-input"
          value={draft}
          maxLength={100}
          autoFocus
          onFocus={(e) => e.target.select()}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") finishRename(true);
            if (e.key === "Escape") {
              e.stopPropagation();
              finishRename(false);
            }
          }}
          onBlur={() => finishRename(true)}
          aria-label="Chat title"
        />
      </div>
    );
  }

  return (
    <div className={`aura-sb-row ${isActive ? "is-active" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <NavLink
        to={`/chat/${conversation.session_id}`}
        className="aura-sb-link"
        onClick={onNavigate}
        onDoubleClick={startRename}
        title={conversation.title}
      >
        <span className="sb-row-icon">
          {isActive ? <Zap size={14} className="text-cyan" /> : <MessageSquare size={14} />}
        </span>
        <span className="sb-link-title">{conversation.title}</span>
      </NavLink>

      <button
        ref={moreRef}
        type="button"
        className="aura-sb-more-btn"
        onClick={() => (menuOpen ? onCloseMenu() : onOpenMenu(conversation.session_id))}
        aria-label={`Options for ${conversation.title}`}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
      >
        <MoreHorizontal size={14} />
      </button>

      {menuOpen && moreRef.current && (
        <ChatMenu
          anchor={moreRef.current}
          onClose={onCloseMenu}
          onRename={startRename}
          onArchive={() => {
            onCloseMenu();
            onArchive(conversation.session_id);
          }}
          onDelete={() => {
            onCloseMenu();
            onDelete(conversation.session_id);
          }}
        />
      )}
    </div>
  );
}

export default function Sidebar({
  conversations = [],
  currentSessionId,
  status = "online",
  onOpenSearch,
  onNewChat,
  onCollapse,
  onNavigate,
  onRename,
  onArchive,
  onDelete,
  archivedCount = 0,
  onOpenArchive,
  onOpenSettings,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const groups = useMemo(() => groupByDate(conversations), [conversations]);

  return (
    <aside className="stitch-desktop-sidebar" aria-label="Aura Workspace Sidebar">
      {/* Top Header Row */}
      <div className="sidebar-top-header">
        <div className="sidebar-brand-group">
          <InfinityIcon size={22} glow />
          <span className="sidebar-brand-text">Aura <span className="brand-inf">∞</span> <span className="brand-ver">v2.5 Ultra</span></span>
        </div>
        {onCollapse && (
          <button
            type="button"
            className="aura-icon-btn sb-collapse-btn"
            onClick={onCollapse}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose size={17} />
          </button>
        )}
      </div>

      {/* Primary Action: + New Session (Matches Desktop Images 4 & 5) */}
      <div className="sidebar-action-slot">
        <button
          type="button"
          className="stitch-new-session-btn"
          onClick={onNewChat}
        >
          <Plus size={15} strokeWidth={2.4} />
          <span>New Session</span>
          <kbd className="btn-shortcut">⌘N</kbd>
        </button>
      </div>

      {/* Search Threads Input */}
      <div className="sidebar-search-slot">
        <button
          type="button"
          className="stitch-search-input-btn"
          onClick={onOpenSearch}
          title="Search threads (Ctrl+K)"
        >
          <Search size={14} className="search-icon" />
          <span>Search threads...</span>
          <kbd className="search-shortcut">⌘K</kbd>
        </button>
      </div>

      {/* Thread History Groups */}
      <div className="sidebar-threads-scroll" role="navigation" aria-label="Chat threads">
        {conversations.length === 0 ? (
          <div className="sidebar-starter-sections">
            {/* If no chats yet, show active template session matching Image 4 */}
            <div className="sidebar-section-group">
              <span className="sidebar-group-title">ACTIVE SESSION</span>
              <div className="aura-sb-row is-active">
                <div className="aura-sb-link">
                  <span className="sb-row-icon"><Zap size={14} className="text-cyan" /></span>
                  <span className="sb-link-title">Distributed Consensus &amp; Raft</span>
                </div>
              </div>
              <div className="aura-sb-row">
                <div className="aura-sb-link">
                  <span className="sb-row-icon"><GitBranch size={14} /></span>
                  <span className="sb-link-title">Reasoning Tree Graph</span>
                </div>
              </div>
            </div>

            <div className="sidebar-section-group">
              <span className="sidebar-group-title">YESTERDAY</span>
              <div className="aura-sb-row">
                <div className="aura-sb-link">
                  <span className="sb-row-icon"><MessageSquare size={14} /></span>
                  <span className="sb-link-title">Mamba vs Transformer Benc...</span>
                </div>
              </div>
              <div className="aura-sb-row">
                <div className="aura-sb-link">
                  <span className="sb-row-icon"><BarChart2 size={14} /></span>
                  <span className="sb-link-title">Q3 Revenue Risk Model</span>
                </div>
              </div>
            </div>

            <div className="sidebar-section-group">
              <span className="sidebar-group-title">PREVIOUS 7 DAYS</span>
              <div className="aura-sb-row">
                <div className="aura-sb-link">
                  <span className="sb-row-icon"><MessageSquare size={14} /></span>
                  <span className="sb-link-title">FastAPI Microservice Spec</span>
                </div>
              </div>
              <div className="aura-sb-row">
                <div className="aura-sb-link">
                  <span className="sb-row-icon"><MessageSquare size={14} /></span>
                  <span className="sb-link-title">Solana Smart Contract Audit</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          groups.map(({ label, items }) => (
            <div key={label} className="sidebar-section-group">
              <span className="sidebar-group-title">{label.toUpperCase()}</span>
              <div className="sidebar-group-list">
                {items?.map((conv) => (
                  <ChatRow
                    key={conv.session_id}
                    conversation={conv}
                    isActive={conv.session_id === currentSessionId}
                    menuOpen={openMenuId === conv.session_id}
                    onOpenMenu={setOpenMenuId}
                    onCloseMenu={() => setOpenMenuId(null)}
                    onNavigate={onNavigate}
                    onRename={onRename}
                    onArchive={onArchive}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Sidebar Footer (Status & User Card matching Image 4 & 5) */}
      <div className="sidebar-footer-pane">
        {/* Status Line with Theme Switcher */}
        <div className="sidebar-sla-line">
          <div className="sla-left">
            <span className="sla-dot" />
            <span>Aura Ultra ∞ · Online</span>
          </div>
          <div className="sla-right-group">
            <ThemeToggle className="sidebar-theme-btn" size={13} />
            <span className="sla-right">100% SLA</span>
          </div>
        </div>

        {/* User Card: Dr. Elena Rostova */}
        <div className="sidebar-user-card" onClick={onOpenSettings}>
          <UserAvatar size={34} status="online" name="Dr. Elena Rostova" />
          <div className="user-text-info">
            <strong className="user-title-name">Dr. Elena Rostova</strong>
            <span className="user-tier-tag">ENTERPRISE / PRO</span>
          </div>
          <button
            type="button"
            className="aura-icon-btn user-gear-btn"
            onClick={(e) => {
              e.stopPropagation();
              onOpenSettings?.();
            }}
            aria-label="Open settings"
          >
            <Sliders size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
