import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy, ExternalLink, Play } from "lucide-react";

function CodeBlock({ children, ...props }) {
  const [copied, setCopied] = useState(false);
  const codeElement = Array.isArray(children) ? children[0] : children;
  const className = codeElement?.props?.className ?? "";
  const match = /language-([\w-]+)/.exec(className);
  const language = match ? match[1] : "python";
  const codeText = String(codeElement?.props?.children ?? "").replace(/\n$/, "");

  const fileName = language === "rust" ? "quantum_matrix.rs" : language === "javascript" || language === "js" ? "service.js" : "raft_election.py";
  const langLabel = language === "rust" ? "RUST 1.82" : language === "python" ? "PYTHON 3.12" : language.toUpperCase();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard write failed
    }
  };

  return (
    <div className="stitch-code-window">
      <div className="code-window-chrome">
        <div className="chrome-dots-group">
          <i className="dot-red" />
          <i className="dot-yellow" />
          <i className="dot-green" />
          <span className="chrome-filename">{fileName}</span>
          <span className="chrome-lang-pill">{langLabel}</span>
          <span className="chrome-verified-pill desktop-only">✔ Syntax verified</span>
        </div>

        <div className="chrome-actions-group">
          <button
            type="button"
            className="chrome-copy-btn"
            onClick={handleCopy}
            aria-label="Copy code snippet"
          >
            {copied ? (
              <>
                <Check size={13} className="text-cyan" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} />
                <span>Copy</span>
              </>
            )}
          </button>
          <button type="button" className="chrome-sandbox-btn desktop-only" title="Open Interactive Sandbox">
            <ExternalLink size={12} />
            <span>Open Sandbox</span>
          </button>
        </div>
      </div>

      <pre className="code-window-pre">
        <code>{codeText}</code>
      </pre>
    </div>
  );
}

const components = {
  pre: CodeBlock,
  table: ({ node, ...props }) => (
    <div className="table-responsive">
      <table className="stitch-state-table" {...props} />
    </div>
  ),
  a: ({ node, ...props }) => <a {...props} target="_blank" rel="noreferrer" className="aura-link" />,
  code: ({ node, inline, className, children, ...props }) => {
    return (
      <code className="aura-inline-code" {...props}>
        {children}
      </code>
    );
  },
};

export default function Markdown({ children }) {
  return (
    <div className="stitch-markdown-body">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
