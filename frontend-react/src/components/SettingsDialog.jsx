import React from "react";
import { createPortal } from "react-dom";
import { X, Moon, Sun, Monitor, Cpu, Sparkles, CheckCircle2, Shield } from "lucide-react";
import InfinityIcon from "./InfinityIcon.jsx";
import { useTheme } from "../hooks/useTheme.js";

export default function SettingsDialog({ isOpen, onClose, status, model }) {
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="aura-modal-backdrop" onClick={onClose}>
      <div className="aura-modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="aura-modal-header">
          <div className="aura-modal-title-group">
            <span className="aura-modal-icon">
              <InfinityIcon size={18} />
            </span>
            <h3>Aura ∞ Preferences</h3>
          </div>
          <button type="button" className="aura-icon-btn" onClick={onClose} aria-label="Close settings">
            <X size={18} />
          </button>
        </div>

        <div className="aura-modal-body">
          <div className="settings-section">
            <label className="settings-label">Appearance</label>
            <div className="theme-options">
              <button
                type="button"
                className={`theme-pill ${theme === "light" ? "is-active" : ""}`}
                onClick={() => setTheme("light")}
              >
                <Sun size={15} /> Light
              </button>
              <button
                type="button"
                className={`theme-pill ${theme === "dark" ? "is-active" : ""}`}
                onClick={() => setTheme("dark")}
              >
                <Moon size={15} /> Dark
              </button>
            </div>
          </div>

          <div className="settings-section">
            <label className="settings-label">Intelligence Engine</label>
            <div className="engine-card">
              <div className="engine-card-left">
                <span className="engine-badge">
                  <Sparkles size={14} />
                </span>
                <div>
                  <strong>{model ?? "Aura Pro v3.4"}</strong>
                  <span>Continuous Neural Memory & Intent Engine</span>
                </div>
              </div>
              <span className={`engine-status-pill status-${status}`}>
                <CheckCircle2 size={13} /> {status === "online" ? "Connected" : status}
              </span>
            </div>
          </div>

          <div className="settings-section">
            <label className="settings-label">Privacy & Session</label>
            <div className="privacy-card">
              <Shield size={16} className="text-primary" />
              <span>Context windows and sessions are processed with strict isolation.</span>
            </div>
          </div>
        </div>

        <div className="aura-modal-footer">
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
