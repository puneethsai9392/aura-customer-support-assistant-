import React from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("[Aura ErrorBoundary]", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          textAlign: "center",
          background: "var(--aura-bg, #f8f8fb)",
          color: "var(--aura-text, #0e0e14)",
          fontFamily: "system-ui, -apple-system, sans-serif"
        }}>
          <div style={{
            maxWidth: "460px",
            padding: "32px",
            borderRadius: "20px",
            background: "var(--aura-surface, #ffffff)",
            border: "1px solid var(--aura-border, #e8e8ef)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "#fee2e2",
              color: "#dc2626",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px"
            }}>
              <AlertTriangle size={24} />
            </div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "8px" }}>
              Something interrupted this view
            </h2>
            <p style={{ fontSize: "0.9rem", color: "var(--aura-text-muted, #7e7d90)", marginBottom: "20px", lineHeight: 1.5 }}>
              {this.state.error?.message || "An unexpected error occurred while loading this workspace."}
            </p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "10px 18px",
                  borderRadius: "9999px",
                  background: "var(--aura-primary, #5e3cf6)",
                  color: "#ffffff",
                  border: "none",
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  cursor: "pointer"
                }}
              >
                <RotateCcw size={15} /> Reload page
              </button>
              <a
                href="/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "10px 18px",
                  borderRadius: "9999px",
                  background: "var(--aura-surface-subtle, #f3f3f7)",
                  color: "var(--aura-text, #0e0e14)",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: "0.88rem"
                }}
              >
                <Home size={15} /> Go to home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
