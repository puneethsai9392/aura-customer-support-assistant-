import React from "react";

export default function UserAvatar({
  size = 32,
  src,
  name = "Dr. Elena Rostova",
  className = "",
  status = null,
  onClick,
}) {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div
      className={`aura-avatar-container ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={name}
      title={name}
      style={{ width: size, height: size }}
    >
      <div className="aura-avatar" style={{ width: size, height: size }}>
        {!imgError && src ? (
          <img
            src={src}
            alt={name}
            onError={() => setImgError(true)}
            className="aura-avatar-img"
          />
        ) : (
          <div className="aura-avatar-fallback">
            <span>ER</span>
          </div>
        )}
      </div>
      {status && <span className={`avatar-status-dot status-${status}`} />}
    </div>
  );
}
