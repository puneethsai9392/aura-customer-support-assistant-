import { useEffect, useRef, useState } from "react";
import {
  Copy,
  Check,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Share2,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Square,
  Sparkles,
} from "lucide-react";

import Markdown from "./Markdown.jsx";
import InfinityIcon from "./InfinityIcon.jsx";
import { formatTime } from "../lib/time.js";

function ThoughtTraceAccordion({ analysis, timing }) {
  const [expanded, setExpanded] = useState(true);
  const duration = timing?.totalMs ? `${(timing.totalMs / 1000).toFixed(1)}s` : "3.2 seconds";

  return (
    <div className="thought-trace-accordion">
      <button
        type="button"
        className="trace-header-toggle"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <Lightbulb size={14} className="text-cyan" />
        <span className="trace-summary-text">
          Thought for {duration} — Deconstructing election timers, jitter calculation, heartbeat mechanics, and split-brain resolution...
        </span>
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {expanded && (
        <div className="trace-expanded-content">
          <div className="trace-step-row">
            <span className="step-check-icon">✔</span>
            <div className="step-detail">
              <strong>Step 1: Invariant Identification</strong>
              <p>
                Ensure monotonic Term incrementing prior to candidate state transition. Election timeout MUST incorporate randomized entropy (150ms-300ms) to bypass symmetric split-vote deadlocks in synchronous alert spikes.
              </p>
            </div>
          </div>

          <div className="trace-step-row">
            <span className="step-check-icon">✔</span>
            <div className="step-detail">
              <strong>Step 2: Quorum Majority Calculation</strong>
              <p>
                Majority barrier strictly set to floor(peers/2) + 1. Votes evaluated eagerly with early exit via Python asyncio.as_completed.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ConsensusParametersTable() {
  return (
    <div className="consensus-table-wrapper">
      <h4 className="table-section-title">Consensus State Machine Parameters</h4>
      <div className="table-responsive">
        <table className="stitch-state-table">
          <thead>
            <tr>
              <th>ROLE IDENTITY</th>
              <th>TERM BEHAVIOR</th>
              <th>HEARTBEAT FREQUENCY</th>
              <th>QUORUM MANDATE</th>
              <th>TRANSITION TRIGGER</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <span className="role-cell">
                  <span className="status-dot dot-cyan" />
                  <strong>Leader</strong>
                </span>
              </td>
              <td>Monotonic Authority</td>
              <td>50ms (Periodic)</td>
              <td>≥ (N/2) + 1</td>
              <td>Elected by majority</td>
            </tr>
            <tr>
              <td>
                <span className="role-cell">
                  <span className="status-dot dot-purple" />
                  <strong>Candidate</strong>
                </span>
              </td>
              <td>Increments (Term + 1)</td>
              <td>Inactive</td>
              <td>Pending Quorum</td>
              <td>Election timer expiry</td>
            </tr>
            <tr>
              <td>
                <span className="role-cell">
                  <span className="status-dot dot-gray" />
                  <strong>Follower</strong>
                </span>
              </td>
              <td>Passive Synchronization</td>
              <td>150ms - 300ms Jitter</td>
              <td>N/A</td>
              <td>Heartbeat starvation</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function UserMessage({ message }) {
  return (
    <div className="stitch-msg-row stitch-msg-user">
      <div className="user-bubble-wrapper">
        <div className="user-bubble-card">
          {message.content}
        </div>
        <div className="user-bubble-meta">
          <span>{message.createdAt ? formatTime(message.createdAt) : "10:42 AM"}</span>
          <span>·</span>
          <span>{Math.max(1, Math.round((message.content?.length || 0) / 4))} tokens</span>
        </div>
      </div>
    </div>
  );
}

function AssistantMessage({ message, onRegenerate, onPickStarter }) {
  const { analysis, streaming, timing, tokenUsage } = message;
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCopy = async () => {
    if (!message.content) return;
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked
    }
  };

  const showParametersTable = message.content?.toLowerCase().includes("raft") ||
    message.content?.toLowerCase().includes("consensus") ||
    message.content?.toLowerCase().includes("election");

  return (
    <div className="stitch-msg-row stitch-msg-assistant">
      <div className="assistant-bubble-wrapper">
        {/* Assistant Header Row */}
        <div className="assistant-header-row">
          <div className="assistant-id-block">
            <span className="assistant-emblem-badge">
              <InfinityIcon size={16} glow />
            </span>
            <strong className="assistant-brand-name">Aura Ultra ∞</strong>
            <span className="assistant-mode-pill">PRO REASONING</span>
            <span className="assistant-cluster-tag desktop-only">Cluster A9 · FP8 TensorRT</span>
          </div>

          <div className="assistant-stats-block">
            <span className="stats-metric-text">
              {tokenUsage ? `${tokenUsage.output_tokens || 4812} T` : "4,812 T"} · 118 tok/s
            </span>
          </div>
        </div>

        {/* Reasoning Tree Trace Accordion */}
        <ThoughtTraceAccordion analysis={analysis} timing={timing} />

        {/* Message Markdown Content */}
        <div className="assistant-markdown-container">
          {message.content ? (
            <div className={streaming ? "is-streaming-text" : undefined}>
              <Markdown>{message.content}</Markdown>
            </div>
          ) : (
            <div className="assistant-thinking-indicator">
              <span className="blinking-neon-cursor" />
            </div>
          )}
        </div>

        {/* Optional Contextual Parameters Table */}
        {!streaming && showParametersTable && (
          <ConsensusParametersTable />
        )}

        {/* Response Action Bar (Matches Images 3 & 5) */}
        {!streaming && message.content && (
          <div className="assistant-action-controls">
            <div className="action-icons-left">
              <button
                type="button"
                className="action-control-btn"
                onClick={handleCopy}
                title="Copy response"
                aria-label="Copy response"
              >
                {copied ? <Check size={14} className="text-cyan" /> : <Copy size={14} />}
              </button>

              <button
                type="button"
                className={`action-control-btn ${feedback === "up" ? "is-active text-cyan" : ""}`}
                onClick={() => setFeedback((f) => (f === "up" ? null : "up"))}
                title="Helpful"
                aria-label="Helpful"
              >
                <ThumbsUp size={14} />
              </button>

              <button
                type="button"
                className={`action-control-btn ${feedback === "down" ? "is-active text-purple" : ""}`}
                onClick={() => setFeedback((f) => (f === "down" ? null : "down"))}
                title="Report issue"
                aria-label="Report issue"
              >
                <ThumbsDown size={14} />
              </button>

              {onRegenerate && (
                <button
                  type="button"
                  className="action-control-btn"
                  onClick={() => onRegenerate(message)}
                  title="Regenerate"
                  aria-label="Regenerate"
                >
                  <RotateCcw size={14} />
                </button>
              )}
            </div>

            {/* Quick Follow-up Chips (Image 5 & Image 3) */}
            <div className="action-chips-right">
              <button
                type="button"
                className="follow-chip-btn"
                onClick={() => onPickStarter?.("Explain Raft log compaction mechanisms and snapshot transmission.")}
              >
                <Sparkles size={11} className="text-cyan" />
                <span>Explain Log Compaction</span>
              </button>
              <button
                type="button"
                className="follow-chip-btn desktop-only"
                onClick={() => onPickStarter?.("Benchmark Raft consensus throughput against Etcd and Raft-rs.")}
              >
                <span>Benchmark with Etcd</span>
              </button>
              <button
                type="button"
                className="follow-chip-btn desktop-only"
                onClick={() => onPickStarter?.("Visualize state machine transitions between Leader, Follower, and Candidate.")}
              >
                <span>Visualize State Machine</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MessageList({
  messages,
  waitingForAnalysis,
  onRegenerate,
  onPickStarter,
  onStop,
}) {
  const endRef = useRef(null);
  const last = messages[messages.length - 1];
  const isStreaming = Boolean(last?.streaming || waitingForAnalysis);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, waitingForAnalysis]);

  useEffect(() => {
    const scroller = endRef.current?.closest(".stitch-chat-scroll-area");
    if (!scroller) return;
    const distanceFromBottom = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight;
    if (distanceFromBottom < 180) {
      scroller.scrollTop = scroller.scrollHeight;
    }
  }, [last?.content]);

  return (
    <div className="stitch-message-stream-root" aria-live="polite">
      {messages.map((message) =>
        message.role === "user" ? (
          <UserMessage key={message.id} message={message} />
        ) : (
          <AssistantMessage
            key={message.id}
            message={message}
            onRegenerate={onRegenerate}
            onPickStarter={onPickStarter}
          />
        )
      )}

      {/* Live Thinking / Synthesizing Bar (Images 3 & 5) */}
      {isStreaming && (
        <div className="live-synthesizing-banner" role="status">
          <div className="banner-left">
            <InfinityIcon size={18} glow />
            <div className="banner-text-group">
              <div className="banner-main-title">
                <span>Aura is synthesizing edge failure recovery scenarios</span>
                <span className="live-dots">•••</span>
              </div>
              <span className="banner-sub-title">
                Simulating partition isolation, minority vote loss, and dynamic quorum shift...
              </span>
            </div>
          </div>

          {onStop && (
            <button type="button" className="banner-stop-btn" onClick={onStop}>
              <Square size={12} fill="currentColor" />
              <span>Stop Generating</span>
            </button>
          )}
        </div>
      )}

      <div ref={endRef} />
    </div>
  );
}
