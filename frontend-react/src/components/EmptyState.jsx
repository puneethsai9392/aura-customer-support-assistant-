import { useState } from "react";
import {
  Code,
  BarChart2,
  Brain,
  FileText,
  ArrowRight,
  Sparkles,
  Layers,
  Activity,
  ExternalLink,
} from "lucide-react";

import InfinityIcon from "./InfinityIcon.jsx";

const ARCHITECTURAL_STARTERS = [
  {
    id: "fastapi",
    badge: "FASTAPI",
    icon: Code,
    title: "Code Architecture",
    desc: "Design an event-driven FastAPI microservice with Redis stream ingestion and graceful error recovery.",
    action: "Synthesize blueprint →",
    prompt: "Design an event-driven FastAPI microservice with Redis stream ingestion and graceful error recovery.",
  },
  {
    id: "quant",
    badge: "QUANT LAB",
    icon: BarChart2,
    title: "Quantum Analytics",
    desc: "Model risk variance for an algorithmic portfolio with scenario stress testing across high-volatility regimes.",
    action: "Run Monte Carlo →",
    prompt: "Model risk variance for an algorithmic portfolio with scenario stress testing across high-volatility regimes.",
  },
  {
    id: "interpretability",
    badge: "INTERPRETABILITY",
    icon: Brain,
    title: "Deep Reasoning",
    desc: "Compare mechanistic interpretability in transformer models versus state-space architectures like Mamba.",
    action: "Open logic canvas →",
    prompt: "Compare mechanistic interpretability in transformer models versus state-space architectures like Mamba.",
  },
  {
    id: "synthesis",
    badge: "SYNTHESIS",
    icon: FileText,
    title: "Executive Briefing",
    desc: "Synthesize key quarterly AI safety research breakthroughs into an executive memorandum for policy directors.",
    action: "Draft memorandum →",
    prompt: "Synthesize key quarterly AI safety research breakthroughs into an executive memorandum for policy directors.",
  },
];

export default function EmptyState({ onPick, disabled }) {
  const [selectedCanvas, setSelectedCanvas] = useState("topology");

  return (
    <div className="stitch-empty-canvas">
      {/* Central Infinity Emblem */}
      <div className="welcome-infinity-stage">
        <div className="infinity-neon-halo" />
        <InfinityIcon size={52} glow />
      </div>

      {/* Pill Badge */}
      <div className="welcome-status-pill">
        <span className="pill-dot-neon" />
        <span>COGNITIVE CONTINUUM ACTIVE</span>
      </div>

      {/* Main Title */}
      <h1 className="welcome-main-headline">
        What would you like to explore today, <span className="text-user-name">Elena?</span>
      </h1>

      {/* Subtitle */}
      <p className="welcome-sub-desc">
        Aura is ready to synthesize distributed code, model quantitative risk, or orchestrate autonomous reasoning workflows.
      </p>

      {/* Recent Workstream Quick Chips */}
      <div className="welcome-recent-chips-strip">
        <span className="recent-strip-label">RECENT:</span>
        <button
          type="button"
          className="recent-chip is-active"
          onClick={() => onPick("Explain the consensus quorum requirements in distributed Raft clusters.")}
          disabled={disabled}
        >
          <span className="chip-dot-cyan" />
          <span>Distributed Raft Consensus</span>
          <span className="chip-badge-status">Active</span>
        </button>

        <button
          type="button"
          className="recent-chip"
          onClick={() => onPick("Construct an authenticated GraphQL subscription pipeline with JWT verification.")}
          disabled={disabled}
        >
          <span className="chip-dot-cyan" />
          <span>GraphQL Auth Flow</span>
          <span className="chip-time">2h ago</span>
        </button>

        <button
          type="button"
          className="recent-chip"
          onClick={() => onPick("Forecast Q3 revenue tail risk variance under varying interest rate volatility regimes.")}
          disabled={disabled}
        >
          <span className="chip-dot-purple" />
          <span>Q3 Revenue Risk Engine</span>
          <span className="chip-time">Yesterday</span>
        </button>

        <button
          type="button"
          className="recent-chip desktop-only"
          onClick={() => onPick("Audit Solana Anchor smart contract CPI invocations for reentrancy vectors.")}
          disabled={disabled}
        >
          <span className="chip-dot-purple" />
          <span>Solana Contract</span>
        </button>
      </div>

      {/* Architectural Starters (4-card grid matching Images 2 & 4) */}
      <div className="architectural-starters-section">
        <div className="starters-header">
          <Sparkles size={14} className="text-cyan" />
          <span>ARCHITECTURAL STARTERS</span>
        </div>

        <div className="starters-cards-grid">
          {ARCHITECTURAL_STARTERS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="starter-card"
                onClick={() => onPick(card.prompt)}
                role="button"
                tabIndex={0}
                aria-disabled={disabled}
              >
                <div className="starter-card-top">
                  <div className="starter-icon-wrap">
                    <Icon size={16} />
                  </div>
                  <span className="starter-tech-badge">{card.badge}</span>
                </div>

                <strong className="starter-title">{card.title}</strong>
                <p className="starter-prompt-desc">{card.desc}</p>

                <div className="starter-action-footer">
                  <span>{card.action}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Autonomous Multimodal Canvases (Interactive Visual Previews, Images 2 & 4) */}
      <div className="multimodal-canvases-section">
        <div className="canvases-header">
          <span>DYNAMIC COMPUTATIONAL CANVASES</span>
          <span className="text-cyan text-sm desktop-only">View all interactive runtimes &gt;</span>
        </div>

        <div className="canvases-grid">
          {/* Card 1: Topology Engine */}
          <div className="canvas-card">
            <div className="canvas-card-top">
              <div className="canvas-title-group">
                <span className="canvas-dot-cyan" />
                <strong>Topology Engine</strong>
                <span className="canvas-sub-tag">Tensor graph node mapping &amp; pipeline synthesis</span>
              </div>
              <span className="canvas-tech-pill">PyTorch 2.4 / ONNX</span>
            </div>

            {/* Neural Net Graph Graphic */}
            <div className="canvas-svg-container">
              <svg width="100%" height="80" viewBox="0 0 340 80" fill="none">
                <line x1="40" y1="40" x2="130" y2="25" stroke="#1f2937" strokeWidth="1.5" />
                <line x1="40" y1="40" x2="130" y2="55" stroke="#1f2937" strokeWidth="1.5" />
                <line x1="130" y1="25" x2="220" y2="40" stroke="#00f0ff" strokeWidth="1.5" />
                <line x1="130" y1="55" x2="220" y2="40" stroke="#a855f7" strokeWidth="1.5" />
                <line x1="220" y1="40" x2="290" y2="40" stroke="#00f0ff" strokeWidth="2" />

                <circle cx="40" cy="40" r="7" fill="#141724" stroke="#ffffff" strokeWidth="2" />
                <text x="40" y="65" textAnchor="middle" fill="#6b7280" fontSize="10">Input</text>

                <circle cx="130" cy="25" r="5" fill="#141724" stroke="#a855f7" strokeWidth="1.5" />
                <circle cx="130" cy="55" r="5" fill="#141724" stroke="#a855f7" strokeWidth="1.5" />
                <text x="130" y="15" textAnchor="middle" fill="#a855f7" fontSize="9">Attention</text>
                <text x="190" y="15" textAnchor="middle" fill="#6b7280" fontSize="9">FeedFwd</text>

                <circle cx="220" cy="40" r="5" fill="#141724" stroke="#00f0ff" strokeWidth="1.5" />

                <circle cx="290" cy="40" r="8" fill="#00f0ff" stroke="#ffffff" strokeWidth="2" />
                <text x="290" y="65" textAnchor="middle" fill="#00f0ff" fontSize="10">Logits</text>
              </svg>
            </div>

            <div className="canvas-card-footer">
              <span>Layers: 48 · Attention Heads: 32</span>
              <button
                type="button"
                className="canvas-action-btn"
                onClick={() => onPick("Generate an interactive PyTorch topology graph for attention head distribution.")}
              >
                Inspect Graph
              </button>
            </div>
          </div>

          {/* Card 2: Monte Carlo Simulation */}
          <div className="canvas-card">
            <div className="canvas-card-top">
              <div className="canvas-title-group">
                <span className="canvas-dot-cyan" />
                <strong>Monte Carlo Simulation</strong>
                <span className="canvas-sub-tag">Gaussian copula volatility forecasting</span>
              </div>
              <span className="canvas-tech-pill">99.8% CI</span>
            </div>

            {/* Volatility Chart Graphic */}
            <div className="canvas-svg-container">
              <svg width="100%" height="80" viewBox="0 0 340 80" fill="none">
                <path d="M20 60 Q 100 58, 180 40 T 320 20" stroke="#00f0ff" strokeWidth="2" fill="none" />
                <path d="M20 60 Q 120 65, 220 55 T 320 50" stroke="#3b82f6" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
                <path d="M20 60 Q 140 70, 240 70 T 320 65" stroke="#1f2937" strokeWidth="1.5" fill="none" />
                <text x="310" y="16" fill="#00f0ff" fontSize="10" textAnchor="end">+24.8% σ</text>
              </svg>
            </div>

            <div className="canvas-card-footer">
              <span>Runs: 10,000 · VaR (99%): -1.82%</span>
              <button
                type="button"
                className="canvas-action-btn"
                onClick={() => onPick("Simulate 10,000 Monte Carlo runs for a multi-asset hedge with Gaussian copula.")}
              >
                Iterate Model
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
