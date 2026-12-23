import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Archive,
  Download,
  Ghost,
  History,
  Mic,
  Moon,
  ShieldCheck,
  Sparkles,
  Tags,
  Zap,
} from "lucide-react";

import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import InfinityIcon from "../components/InfinityIcon.jsx";
import { useScrollSpy } from "../hooks/useScrollSpy.js";
import { scrollToSection } from "../lib/scroll.js";

const TOC = [
  { id: "overview", label: "Overview" },
  { id: "getting-started", label: "Getting started" },
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How it works" },
  { id: "privacy", label: "Privacy & data" },
  { id: "shortcuts", label: "Keyboard shortcuts" },
  { id: "faq", label: "FAQ" },
];

const FEATURES = [
  { icon: Zap, title: "Live replies", text: "Answers appear word by word. Press Stop (■) to end a reply early." },
  { icon: Tags, title: "Intent detection", text: "Every message is classified (reasoning, synthesis, problem solving…) before it's answered." },
  { icon: BarChart3, title: "Message insights", text: "See the intent, risk, priority and token usage of the latest reply." },
  { icon: History, title: "Chat history", text: "Chats are saved automatically. Search them (Ctrl/⌘ + K) and rename, archive or delete them from the sidebar." },
  { icon: Archive, title: "Archive & restore", text: "Archived or deleted chats wait in Archived chats for 30 days, so you can restore them. After that they are removed for good." },
  { icon: Ghost, title: "Incognito", text: "A full-screen chat that is never saved. It disappears when you leave." },
  { icon: Mic, title: "Voice input", text: "Click the mic and speak; your words appear in the message box." },
  { icon: Download, title: "Export & share", text: "Download a chat as a Markdown file, or copy a link to it." },
  { icon: Moon, title: "Light & dark", text: "Switch themes from the sidebar or the top bar. Your choice is remembered." },
];

const STEPS = [
  { title: "Understand", text: "Aura reads your message and classifies its intent, risk and priority profile." },
  { title: "Check", text: "The understanding is verified against strict rules, so mistakes are caught before you see them." },
  { title: "Answer", text: "Aura synthesizes a nuanced, structured reply using context anchors and recent messages." },
  { title: "Save", text: "The finished chat is stored in your personal session history (except in incognito)." },
];

const SHORTCUTS = [
  { keys: ["Enter"], action: "Send message" },
  { keys: ["Shift", "Enter"], action: "New line" },
  { keys: ["Ctrl / ⌘", "K"], action: "Search chats" },
  { keys: ["Esc"], action: "Close a panel or menu · stop voice input" },
  { keys: ["Double-click"], action: "Rename a chat in the sidebar" },
];

const FAQ = [
  {
    q: "Is my chat saved?",
    a: "Yes, normal chats are saved in Aura's database so they appear in your sidebar. Incognito chats are never saved.",
  },
  {
    q: "I deleted a chat by mistake. Can I get it back?",
    a: "Yes, within 30 days. Open “Archived chats” at the bottom of the sidebar and click Restore. You can also click Undo right after deleting.",
  },
  {
    q: "Does Aura remember earlier messages?",
    a: "Yes, it uses continuous session memory of the current chat, so follow-up questions work seamlessly.",
  },
  {
    q: "Why didn't my stopped reply show up after a refresh?",
    a: "Replies are saved only once they finish. A stopped or interrupted reply is not stored.",
  },
  {
    q: "The mic button is greyed out.",
    a: "Your browser doesn't support voice input. Use Chrome, Edge or Safari, and allow microphone access when asked.",
  },
  {
    q: "What are input and output tokens?",
    a: "Tokens are units of text the AI processes (input) and generates (output). Each reply shows token metrics across its analysis calls.",
  },
];

export default function Documentation() {
  const active = useScrollSpy(TOC.map((item) => item.id));

  const jump = (event, id) => {
    event.preventDefault();
    scrollToSection(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="aura-landing-page docs-page">
      <SiteHeader active="docs" />

      <header className="docs-hero container">
        <span className="aura-eyebrow-pill">
          <InfinityIcon size={14} variant="solid" /> Documentation
        </span>
        <h1 className="hero-headline">
          Everything you need to <span className="grad-text">use Aura ∞</span>
        </h1>
        <p className="hero-desc">A comprehensive guide to Aura's continuous intelligence architecture and workspace.</p>
      </header>

      <div className="container docs-layout">
        <nav className="docs-toc" aria-label="On this page">
          <p className="docs-toc-title">On this page</p>
          {TOC.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : undefined}
              onClick={(event) => jump(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <main className="docs-content">
          <section id="overview" className="docs-section">
            <h2>Overview</h2>
            <p>
              Aura ∞ is an advanced AI companion designed for thinkers, builders, and professionals. You can explore ideas,
              synthesize complex literature, architect systems, or solve technical problems with structured clarity.
            </p>
            <p>
              Before answering, Aura first <strong>understands</strong> your message (intent, depth, priority) and
              <strong> verifies</strong> that understanding against strict constraints. Only then does it generate the structured reply.
            </p>
          </section>

          <section id="getting-started" className="docs-section">
            <h2>Getting started</h2>
            <ol className="docs-steps">
              <li>
                <strong>Open the app.</strong> Click <Link to="/chat">Start a conversation</Link>.
              </li>
              <li>
                <strong>Ask anything.</strong> Type your question, click a suggested prompt card, or use voice dictation.
              </li>
              <li>
                <strong>Continue exploring.</strong> Ask follow-up questions; Aura retains full context anchors.
              </li>
              <li>
                <strong>Organize your thoughts.</strong> Your sessions are preserved in the sidebar, grouped by recency.
              </li>
            </ol>
            <Link to="/chat" className="btn btn-primary">
              Open Aura Chat <ArrowRight size={16} />
            </Link>
          </section>

          <section id="features" className="docs-section">
            <h2>Features</h2>
            <div className="docs-grid">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <div key={title} className="docs-card">
                  <div className="docs-card-icon">
                    <Icon size={18} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="how-it-works" className="docs-section">
            <h2>How it works</h2>
            <div className="docs-pipeline">
              {STEPS.map((step, index) => (
                <div key={step.title} className="pipeline-step">
                  <span className="step-num">0{index + 1}</span>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="privacy" className="docs-section">
            <h2>Privacy &amp; data</h2>
            <p>
              Your conversations are stored in a dedicated local database so you can return to them anytime. When you use
              <strong> Incognito mode</strong>, nothing is ever persisted.
            </p>
          </section>

          <section id="shortcuts" className="docs-section">
            <h2>Keyboard shortcuts</h2>
            <table className="aura-table">
              <thead>
                <tr>
                  <th>Shortcut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {SHORTCUTS.map(({ keys, action }) => (
                  <tr key={action}>
                    <td>
                      {keys.map((k) => (
                        <kbd key={k} className="search-shortcut">
                          {k}
                        </kbd>
                      ))}
                    </td>
                    <td>{action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section id="faq" className="docs-section">
            <h2>Frequently asked questions</h2>
            <div className="faq-list">
              {FAQ.map(({ q, a }) => (
                <div key={q} className="faq-item">
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
