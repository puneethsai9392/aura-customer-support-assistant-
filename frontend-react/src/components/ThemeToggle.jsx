import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme.js";

export default function ThemeToggle({ className = "", size = 16, showLabel = false }) {
  const [theme, toggleTheme] = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`aura-theme-toggle-btn ${className}`}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <span className="theme-toggle-icon-wrap">
        {isDark ? (
          <Sun size={size} className="theme-icon sun-icon" />
        ) : (
          <Moon size={size} className="theme-icon moon-icon" />
        )}
      </span>
      {showLabel && (
        <span className="theme-toggle-text">{isDark ? "Light" : "Dark"}</span>
      )}
    </button>
  );
}
