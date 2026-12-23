import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Shield,
  Copy,
  Check,
  Play,
  Compass,
  Lock,
  Globe,
  Radio,
  ExternalLink,
} from "lucide-react";

import InfinityIcon from "../components/InfinityIcon.jsx";
import UserAvatar from "../components/UserAvatar.jsx";
import MobileNav from "../components/MobileNav.jsx";
import SettingsDialog from "../components/SettingsDialog.jsx";
import { useBackendStatus } from "../hooks/useBackendStatus.js";

export default function Landing() {
  const navigate = useNavigate();
  const { status, model } = useBackendStatus();
  const [copiedCode, setCopiedCode] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const rustCode = `pub struct TensorShard<'a> {
    matrix_id: &'a Uuid,
    quantum_coherence: f64,
    depth_rank: usize,
}

impl<'a> TensorShard<'a> {
    pub async fn stream_forward(&mut self, ctx: &mut ExecContext) -> Result<ShardReceipt> {
        let span = trace_span!("quantum_tensor_shard", id = %self.matrix_id);
        let _guard = span.enter();
        
        // Zero-copy SIMD parallel reduction over interconnect fabric
        let weights = ctx.acquire_barrier(self.depth_rank).await?;
        let output = dispatch_tensor_kernel(&weights, self.quantum_coherence)?;
        
        Ok(ShardReceipt::acknowledged(output))
    }
}`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(rustCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // clipboard write failed
    }
  };

  return (
    <div className="stitch-landing-root">
      {/* =========================================================
          Top Navigation Bar (Matches Desktop Image 6 & Mobile Image 1)
          ========================================================= */}
      <header className="stitch-nav-header">
        <div className="container stitch-nav-inner">
          <div className="nav-brand-slot">
            <Link to="/" className="stitch-nav-logo">
              <InfinityIcon size={26} glow />
              <div className="logo-text-block">
                <span className="brand-title">Aura <span className="brand-inf">∞</span></span>
                <span className="brand-badge-sub">● AURA ULTRA V2.5</span>
              </div>
            </Link>
          </div>

          <nav className="nav-desktop-links" aria-label="Desktop Navigation">
            <a href="#platform" className="nav-text-link">Platform</a>
            <a href="#architecture" className="nav-text-link">Architecture</a>
            <a href="#benchmarks" className="nav-text-link">Benchmarks</a>
            <a href="#enterprise" className="nav-text-link">Enterprise Tree</a>
          </nav>

          <div className="nav-actions-slot">
            <button
              type="button"
              className="nav-signin-link desktop-only"
              onClick={() => navigate("/chat")}
            >
              Sign In
            </button>
            <Link to="/chat" className="btn btn-primary btn-sm nav-cta-btn">
              <span>Launch Workspace</span>
              <ArrowRight size={14} />
            </Link>
            <div
              className="nav-avatar-wrap"
              onClick={() => setSettingsOpen(true)}
              title="Aura Preferences"
            >
              <UserAvatar size={34} status="online" />
            </div>
          </div>
        </div>
      </header>

      <main className="stitch-landing-body">
        {/* =========================================================
            Hero Section
            ========================================================= */}
        <section className="stitch-hero-section container">
          {/* Top Status Pill */}
          <div className="hero-status-pill">
            <span className="status-neon-dot" />
            <span className="status-label">SYSTEM ONLINE • V2.5 ULTRA ACTIVATED</span>
            <span className="pill-divider desktop-only" />
            <span className="status-sub-label desktop-only">Global Compute: 28 Regions Active</span>
          </div>

          {/* Central Glowing Infinity Emblem */}
          <div className="hero-center-infinity-emblem">
            <div className="infinity-glow-halo" />
            <InfinityIcon size={64} glow />
          </div>

          {/* Synthetic Cognition Platform Tag */}
          <span className="hero-platform-tag">SYNTHETIC COGNITION PLATFORM</span>

          {/* Display Headline */}
          <h1 className="hero-display-title">
            Intelligence <span className="gradient-text">Without Limits.</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-display-sub">
            Meet <strong>Aura —</strong> the cognitive architecture engineered for deep multi-step reasoning, instant code synthesis, and persistent infinite memory context across mission-critical execution planes.
          </p>

          {/* Hero CTAs */}
          <div className="hero-actions-row">
            <Link to="/chat" className="btn btn-primary btn-hero">
              <span>Launch Workspace</span>
              <ArrowRight size={16} />
            </Link>
            <a href="#architecture" className="btn btn-glass btn-hero">
              <Compass size={16} />
              <span>Explore Capabilities</span>
            </a>
          </div>

          {/* Trust Tags */}
          <div className="hero-trust-strip desktop-only">
            <span>Enterprise Air-Gapped Ready</span>
            <span className="trust-sep">·</span>
            <span>Sub-180ms TTFT</span>
            <span className="trust-sep">·</span>
            <span>Zero-Retention Training</span>
          </div>

          {/* 4 Metric Cards (3 on mobile) */}
          <div className="hero-metrics-grid">
            <div className="hero-metric-card">
              <div className="metric-header">
                <span className="metric-tag">CONTEXT WINDOW</span>
                <Layers size={14} className="metric-icon" />
              </div>
              <strong className="metric-value">128k</strong>
              <p className="metric-desc">Zero-degradation recall on 200+ page operational dossiers</p>
            </div>

            <div className="hero-metric-card">
              <div className="metric-header">
                <span className="metric-tag">LATENCY FLOOR</span>
                <Radio size={14} className="metric-icon" />
              </div>
              <strong className="metric-value">&lt; 180ms</strong>
              <p className="metric-desc">Time to first generative token via distributed edge execution</p>
            </div>

            <div className="hero-metric-card">
              <div className="metric-header">
                <span className="metric-tag">REASONING PRECISION</span>
                <Cpu size={14} className="metric-icon" />
              </div>
              <strong className="metric-value">99.8%</strong>
              <p className="metric-desc">GSM8k &amp; HumanEval-verified multi-step logic correctness</p>
            </div>

            <div className="hero-metric-card desktop-only">
              <div className="metric-header">
                <span className="metric-tag">GLOBAL COMPUTE</span>
                <Globe size={14} className="metric-icon" />
              </div>
              <strong className="metric-value">28 Regions</strong>
              <p className="metric-desc">Sub-millisecond P99 interconnected inference fabric</p>
            </div>
          </div>
        </section>

        {/* =========================================================
            Live Synthesis Stream Section (Matches Images 1 & 6)
            ========================================================= */}
        <section id="platform" className="stitch-synthesis-section container">
          <div className="section-header-row">
            <div>
              <span className="section-kicker">COGNITIVE EXECUTION WORKSPACE</span>
              <h2 className="section-title">Live Synthesis Stream</h2>
            </div>
            <div className="section-tags-row desktop-only">
              <span className="tech-badge">Target: LLVM IR v18.1 · SANDBOX ACTIVE</span>
              <span className="neon-status-pill">● Live Synthesis</span>
            </div>
          </div>

          {/* 2-Column Split Interactive Canvas (Desktop) / Stacked (Mobile) */}
          <div className="live-synthesis-canvas">
            {/* Left Column: Prompt & Reasoning Tree */}
            <div className="synthesis-left-pane">
              <div className="active-prompt-box">
                <div className="prompt-meta-row">
                  <span className="prompt-label">ACTIVE PROMPT CONTEXT</span>
                  <span className="token-cost-badge">USER · TOKEN #1920</span>
                </div>
                <blockquote className="prompt-quote-text">
                  “Generate a high-frequency quantum tensor shard in Rust with zero-copy alignment and core heap allocations during socket connection.”
                </blockquote>
              </div>

              {/* Autonomous Reasoning Tree */}
              <div className="reasoning-tree-box">
                <div className="tree-header">
                  <Sparkles size={14} className="text-cyan" />
                  <span>AUTONOMOUS REASONING TREE</span>
                  <span className="tree-status-badge">VERIFIED · 42ms</span>
                </div>

                <div className="tree-step-item">
                  <div className="step-num-badge">1</div>
                  <div className="step-content">
                    <strong>Compute Allocation</strong>
                    <p>Enforce zero-copy layout and core heap bounds for direct memory pipeline.</p>
                  </div>
                </div>

                <div className="tree-step-item">
                  <div className="step-num-badge">2</div>
                  <div className="step-content">
                    <strong>Memory Barrier Analysis</strong>
                    <p>Synchronize inter-thread queue states without mutex saturation lock.</p>
                  </div>
                </div>

                <div className="tree-step-item">
                  <div className="step-num-badge">3</div>
                  <div className="step-content">
                    <strong>Formal Lifetime Proof</strong>
                    <p>Verified static borrow-checker constraints across async channel drop.</p>
                  </div>
                </div>
              </div>

              <div className="synthesis-left-footer">
                <span className="footer-metric">⚡ 4,828 TFLOPS Reserved</span>
                <span className="footer-metric">AST Depth: 14</span>
                <span className="footer-metric text-success">0 Errors · 0 Warnings</span>
              </div>
            </div>

            {/* Right Column: Code Editor & Execution Profile */}
            <div className="synthesis-right-pane">
              <div className="code-editor-chrome">
                <div className="editor-dots">
                  <i className="dot-red" />
                  <i className="dot-yellow" />
                  <i className="dot-green" />
                  <span className="editor-filename">quantum_matrix.rs</span>
                  <span className="editor-lang-pill">RUST 1.82</span>
                </div>
                <div className="editor-actions">
                  <button type="button" className="editor-copy-btn" onClick={handleCopyCode}>
                    {copiedCode ? <Check size={13} className="text-success" /> : <Copy size={13} />}
                    <span>{copiedCode ? "Copied" : "Copy Code"}</span>
                  </button>
                  <button type="button" className="editor-run-btn desktop-only" onClick={() => navigate("/chat")}>
                    <Play size={12} fill="currentColor" />
                    <span>Run Test Suite</span>
                  </button>
                </div>
              </div>

              <pre className="code-editor-pre">
                <code>{rustCode}</code>
              </pre>

              <div className="execution-profile-bar">
                <div className="profile-badge">
                  <span className="profile-dot" />
                  <span>EXECUTION PROFILE: 32.8 μs</span>
                </div>
                <span className="profile-detail">P99 42.10 μs</span>
                <span className="profile-detail">Zero Heap Drop</span>
                <span className="profile-detail text-cyan">40.58MB/s TCP Throughput</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            Architectural Foundations (Matches Images 1 & 6)
            ========================================================= */}
        <section id="architecture" className="stitch-foundations-section container">
          <div className="section-header-centered">
            <span className="section-kicker">FIRST-PRINCIPLES COGNITIVE ENGINE</span>
            <h2 className="section-title">Architectural Foundations</h2>
            <p className="section-subtitle">
              Engineered from the metal up for deterministic runtime. Aura handles not calculated thought; it constructs verified hypothesis graphs before emitting a single token.
            </p>
          </div>

          <div className="foundations-grid">
            {/* Card 1: Infinite Memory Matrix */}
            <article className="foundation-card">
              <div className="foundation-top">
                <div className="foundation-icon-wrap">
                  <InfinityIcon size={20} />
                </div>
                <span className="foundation-badge">NON-DEGRADING ATTENTION</span>
              </div>
              <h3 className="foundation-title">Infinite Memory Matrix</h3>
              <p className="foundation-desc">
                Persistent contextual retention that connects thousands of session turns. Aura remembers your project conventions, architectural preferences, and logical anchors forever.
              </p>
              <div className="foundation-visual-box">
                <div className="retention-curve-preview">
                  <div className="curve-label-row">
                    <span>Context Retention Curve</span>
                    <strong className="text-cyan">100% at 128k</strong>
                  </div>
                  <div className="curve-line-mock">
                    <div className="curve-fill-bar" style={{ width: "96%" }} />
                  </div>
                </div>
              </div>
              <Link to="/chat" className="foundation-link">
                <span>Persistent Recall Vectors</span>
                <ArrowRight size={13} />
              </Link>
            </article>

            {/* Card 2: Instant Code Synthesis */}
            <article className="foundation-card">
              <div className="foundation-top">
                <div className="foundation-icon-wrap">
                  <Terminal size={18} />
                </div>
                <span className="foundation-badge">POLYGLOT COMPILER JIT</span>
              </div>
              <h3 className="foundation-title">Instant Code Synthesis</h3>
              <p className="foundation-desc">
                Low-latency polyglot compiler integration. Aura compiles, runs test harnesses, and self-repairs runtime logic within the chat stream prior to output display.
              </p>
              <div className="foundation-visual-box">
                <div className="compiler-metrics-row">
                  <span className="stat-pill">Rust / C++20 / Python JIT</span>
                  <span className="stat-pill text-cyan">54,000 LOC/sec</span>
                </div>
                <div className="compiler-substats">
                  <span>Memory: 1.4MB</span>
                  <span>CPU: 3.2%</span>
                  <span className="text-success">Failures: 0%</span>
                </div>
              </div>
              <Link to="/chat" className="foundation-link">
                <span>Multi-Language Sandboxing</span>
                <ArrowRight size={13} />
              </Link>
            </article>

            {/* Card 3: Autonomous Deep Reasoning */}
            <article className="foundation-card">
              <div className="foundation-top">
                <div className="foundation-icon-wrap">
                  <Cpu size={18} />
                </div>
                <span className="foundation-badge">INFERENCE-TIME SEARCH</span>
              </div>
              <h3 className="foundation-title">Autonomous Deep Reasoning</h3>
              <p className="foundation-desc">
                Transparent multi-tier cognitive tree search. Aura unfolds step-by-step logic nodes, challenging hypotheses before presenting conclusions.
              </p>
              <div className="foundation-visual-box">
                <div className="reasoning-metric-row">
                  <span>Hypothesis Pruning</span>
                  <strong className="text-purple">98.4% Confidence</strong>
                </div>
                <div className="confidence-bars-row">
                  <div className="conf-bar is-active" />
                  <div className="conf-bar is-active" />
                  <div className="conf-bar is-active" />
                  <div className="conf-bar" />
                </div>
              </div>
              <Link to="/chat" className="foundation-link">
                <span>Transparent Logic Graphs</span>
                <ArrowRight size={13} />
              </Link>
            </article>
          </div>
        </section>

        {/* =========================================================
            Global Edge Intelligence & Privacy (Image 6 & Image 1)
            ========================================================= */}
        <section id="enterprise" className="stitch-privacy-section container">
          <div className="privacy-card-split">
            <div className="privacy-left-col">
              <span className="section-kicker">ZERO-TRUST ARCHITECTURE</span>
              <h3 className="privacy-heading">
                Global Edge Intelligence. Uncompromising Privacy.
              </h3>
              <p className="privacy-text">
                Customer inputs are tokenized into client-side enclaves with zero persistent memory retention unless cryptographically opt-in. Encrypted natively across 28 global fiber nodes.
              </p>
              <ul className="privacy-checklist">
                <li>
                  <Shield size={14} className="text-cyan" />
                  <span>End-to-end hardware isolated enclaves</span>
                </li>
                <li>
                  <Lock size={14} className="text-cyan" />
                  <span>Zero training on customer data</span>
                </li>
                <li>
                  <Cpu size={14} className="text-cyan" />
                  <span>FIPS 140-3 Validated Cryptography</span>
                </li>
              </ul>
            </div>

            <div className="privacy-right-col">
              <div className="nodes-network-preview">
                <div className="network-header">
                  <span className="net-title">Active Edge Nodes</span>
                  <span className="net-status text-success">28/28 Passed</span>
                </div>
                <div className="network-mesh-svg">
                  <svg width="100%" height="120" viewBox="0 0 240 120" fill="none">
                    <line x1="30" y1="60" x2="120" y2="30" stroke="#1f2937" strokeWidth="1.5" />
                    <line x1="120" y1="30" x2="210" y2="60" stroke="#1f2937" strokeWidth="1.5" />
                    <line x1="30" y1="60" x2="120" y2="90" stroke="#1f2937" strokeWidth="1.5" />
                    <line x1="120" y1="90" x2="210" y2="60" stroke="#1f2937" strokeWidth="1.5" />
                    <line x1="120" y1="30" x2="120" y2="90" stroke="#00f0ff" strokeWidth="1.5" strokeDasharray="3 3" />
                    <circle cx="30" cy="60" r="5" fill="#00f0ff" />
                    <circle cx="120" cy="30" r="5" fill="#a855f7" />
                    <circle cx="120" cy="90" r="5" fill="#00f0ff" />
                    <circle cx="210" cy="60" r="5" fill="#a855f7" />
                    <circle cx="120" cy="60" r="8" fill="#a855f7" fillOpacity="0.3" stroke="#a855f7" strokeWidth="1.5" />
                  </svg>
                </div>
                <div className="network-footer">
                  <span>Avg Global Routing: 14.1ms</span>
                  <span className="text-cyan">P99: 18ms latency</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            Final Call To Action Banner
            ========================================================= */}
        <section className="stitch-final-cta-section container">
          <div className="final-cta-box">
            <div className="cta-emblem-wrap">
              <InfinityIcon size={38} glow />
            </div>

            <h2 className="cta-title">Ready for unbounded reasoning?</h2>
            <p className="cta-subtitle">
              Experience instant execution, continuous multi-turn memory, and mathematical rigor. Launch the terminal or integrate via high-throughput REST and gRPC APIs.
            </p>

            <div className="cta-buttons-row">
              <Link to="/chat" className="btn btn-primary btn-cta">
                <span>Launch Workspace Now</span>
                <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                className="btn btn-glass btn-cta"
                onClick={() => navigate("/chat")}
              >
                <span>Request Enterprise Pilot</span>
              </button>
            </div>

            <div className="compliance-badges-row">
              <span>SOC 2 TYPE II</span>
              <span className="comp-sep">·</span>
              <span>ISO 27001</span>
              <span className="comp-sep">·</span>
              <span>HIPAA COMPLIANT</span>
              <span className="comp-sep">·</span>
              <span>AIR-GAPPED READY</span>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          Footer
          ========================================================= */}
      <footer className="stitch-landing-footer">
        <div className="container footer-content-row">
          <div className="footer-left">
            <InfinityIcon size={18} glow />
            <span className="footer-brand-title">Aura ∞ · Executive Cognitive Architecture</span>
          </div>
          <div className="footer-right">
            <span>© 2025 Aura Intelligence Corporation. All rights reserved. Sub-atomic deterministic execution.</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar (Image 1) */}
      <MobileNav
        activeTab="overview"
        onOpenHistory={() => navigate("/chat")}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <SettingsDialog
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        status={status}
        model={model}
      />
    </div>
  );
}
