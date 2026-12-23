import { Link } from "react-router-dom";
import InfinityIcon from "./InfinityIcon.jsx";

export default function Logo({
  to = "/",
  subtitle = "● AURA ULTRA V2.5",
  size = "md",
  showSymbol = true,
  className = "",
}) {
  return (
    <Link to={to} className={`aura-logo aura-logo-${size} ${className}`}>
      {showSymbol && (
        <span className="aura-logo-badge">
          <InfinityIcon size={size === "sm" ? 18 : size === "lg" ? 28 : 22} glow />
        </span>
      )}
      <div className="aura-logo-text-group">
        <div className="aura-brand-row">
          <span className="aura-brand-name">Aura</span>
          <span className="aura-brand-infinity">∞</span>
        </div>
        {subtitle && <span className="aura-logo-sub">{subtitle}</span>}
      </div>
    </Link>
  );
}
