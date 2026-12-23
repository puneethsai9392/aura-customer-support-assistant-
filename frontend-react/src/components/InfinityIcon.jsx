import React from "react";

/**
 * Aura ∞ Infinity Symbol Component
 * Renders the exact cybernetic glowing infinity emblem from the Stitch design references,
 * with cyan-to-purple neon gradients, radial glow filters, and mathematical precision.
 */
export default function InfinityIcon({
  size = 24,
  className = "",
  variant = "stitch", // 'stitch' | 'glow' | 'gradient' | 'cyan' | 'purple' | 'white'
  glow = false,
  ...props
}) {
  const id = React.useId();
  const gradId = `aura-inf-grad-${id.replace(/:/g, "")}`;
  const glowId = `aura-inf-glow-${id.replace(/:/g, "")}`;
  const coreGradId = `aura-inf-core-${id.replace(/:/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`aura-infinity-icon ${className}`}
      {...props}
    >
      <defs>
        {/* Stitch signature neon cyan-to-purple gradient */}
        <linearGradient id={gradId} x1="3" y1="9" x2="29" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00f0ff" />
          <stop offset="45%" stopColor="#818cf8" />
          <stop offset="80%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>

        {/* Center core pulse gradient */}
        <radialGradient id={coreGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#00f0ff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>

        {/* Neon outer glow filter */}
        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer ambient glow halo for the glowing emblem */}
      {(glow || variant === "glow") && (
        <path
          d="M23.5 11C21 11 18.8 12.8 16 16C13.2 19.2 11 21 8.5 21C5.5 21 3 18.7 3 16C3 13.3 5.5 11 8.5 11C11 11 13.2 12.8 16 16C18.8 19.2 21 21 23.5 21C26.5 21 29 18.7 29 16C29 13.3 26.5 11 23.5 11Z"
          stroke={`url(#${gradId})`}
          strokeWidth="4.5"
          strokeOpacity="0.4"
          filter={`url(#${glowId})`}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Main mathematical infinity stroke */}
      <path
        d="M23.5 11C21 11 18.8 12.8 16 16C13.2 19.2 11 21 8.5 21C5.5 21 3 18.7 3 16C3 13.3 5.5 11 8.5 11C11 11 13.2 12.8 16 16C18.8 19.2 21 21 23.5 21C26.5 21 29 18.7 29 16C29 13.3 26.5 11 23.5 11Z"
        stroke={variant === "white" ? "#ffffff" : `url(#${gradId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Core focal points inside both loops (seen in Stitch images) */}
      <circle cx="9" cy="16" r="1.4" fill="#00f0ff" opacity="0.9" />
      <circle cx="23" cy="16" r="1.4" fill="#c084fc" opacity="0.9" />
      <circle cx="16" cy="16" r="1" fill="#ffffff" opacity="0.8" />
    </svg>
  );
}
