import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Square,
  Paperclip,
  Globe,
  Code2,
  Mic,
  MicOff,
  Sparkles,
  Brain,
  Shield,
} from "lucide-react";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition.js";

const MAX_LENGTH = 5000;

export default function Composer({
  onSend,
  onStop,
  busy = false,
  placeholder = "Ask Aura anything...",
  selectedModel = "Aura Ultra ∞ v2.5",
}) {
  const [text, setText] = useState("");
  const [webSearchActive, setWebSearchActive] = useState(true);
  const [codeInterpreterActive, setCodeInterpreterActive] = useState(false);
  const [extendedReasoning, setExtendedReasoning] = useState(true);
  const textareaRef = useRef(null);
  const textBeforeVoiceRef = useRef("");
  const fileInputRef = useRef(null);

  const voice = useSpeechRecognition({
    onTranscript: (spoken) => {
      const before = textBeforeVoiceRef.current;
      const combined = before && spoken ? `${before.replace(/\s+$/, "")} ${spoken}` : before || spoken;
      setText(combined.slice(0, MAX_LENGTH));
    },
  });

  // Auto-grow textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const newHeight = Math.min(el.scrollHeight, 180);
    el.style.height = `${newHeight}px`;
  }, [text]);

  useEffect(() => {
    if (!busy) textareaRef.current?.focus();
  }, [busy]);

  const toggleVoice = () => {
    if (!voice.listening) textBeforeVoiceRef.current = text;
    voice.toggle();
  };

  const submit = () => {
    if (!text.trim() || busy) return;
    voice.cancel();
    onSend(text);
    setText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape" && voice.listening) {
      e.stopPropagation();
      voice.stop();
    } else if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setText((prev) => `${prev ? prev + "\n" : ""}[Attached context: ${file.name}] `);
    }
  };

  return (
    <div className="stitch-composer-dock-container">
      <form
        className="stitch-composer-card"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        {/* Text Input Row */}
        <div className="composer-textarea-row">
          <textarea
            ref={textareaRef}
            rows={1}
            value={text}
            maxLength={MAX_LENGTH}
            placeholder={voice.listening ? "Listening… speak now" : placeholder}
            onChange={(e) => {
              if (voice.listening) voice.stop();
              setText(e.target.value);
            }}
            onKeyDown={onKeyDown}
            aria-label="Message prompt"
          />
        </div>

        {/* Toolbar Row */}
        <div className="composer-toolbar-row">
          <div className="toolbar-left-tools">
            {/* Attachment Button */}
            <button
              type="button"
              className="tool-btn"
              onClick={handleAttachmentClick}
              title="Attach context files or datasets"
              aria-label="Attach file"
            >
              <Paperclip size={16} />
            </button>

            {/* Web Search Toggle (Images 2, 4, 5) */}
            <button
              type="button"
              className={`tool-pill-toggle ${webSearchActive ? "is-active" : ""}`}
              onClick={() => setWebSearchActive((v) => !v)}
              title="Web Search"
            >
              <Globe size={14} className="text-cyan" />
              <span>Web Search</span>
              <span className={`toggle-dot ${webSearchActive ? "dot-cyan" : ""}`} />
            </button>

            {/* Code Interpreter Toggle (Desktop Images 4 & 5) */}
            <button
              type="button"
              className={`tool-pill-toggle desktop-only ${codeInterpreterActive ? "is-active" : ""}`}
              onClick={() => setCodeInterpreterActive((v) => !v)}
              title="Code Interpreter Sandbox"
            >
              <Code2 size={14} />
              <span>&lt; &gt; Code Interpreter</span>
            </button>

            {/* Extended Reasoning Toggle (Desktop) */}
            <button
              type="button"
              className={`tool-pill-toggle desktop-only ${extendedReasoning ? "is-active" : ""}`}
              onClick={() => setExtendedReasoning((v) => !v)}
              title="Reasoning: Extended"
            >
              <Brain size={14} />
              <span>Reasoning: Extended</span>
            </button>

            {/* Voice Dictation */}
            <button
              type="button"
              className={`tool-btn ${voice.listening ? "is-listening" : ""}`}
              onClick={toggleVoice}
              disabled={!voice.supported}
              title={voice.listening ? "Stop voice dictation" : "Voice input"}
              aria-label="Voice input"
            >
              {voice.listening ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
          </div>

          <div className="toolbar-right-tools">
            <span className="submit-shortcut-hint desktop-only">
              ⌘ + ↵ submit
            </span>

            {busy ? (
              <button
                type="button"
                className="composer-send-btn is-stop"
                onClick={onStop}
                aria-label="Stop generation"
                title="Stop generation"
              >
                <Square size={13} fill="currentColor" />
              </button>
            ) : (
              <button
                type="submit"
                className="composer-send-btn"
                disabled={!text.trim()}
                aria-label="Send message"
                title="Send message"
              >
                <ArrowUp size={17} strokeWidth={2.4} />
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Footer Disclaimer & Context Window Status (Images 2, 4, 5) */}
      <div className="composer-footer-status">
        <span className="desktop-only">
          <span className="status-dot dot-cyan" /> Raft State Loaded · Context: 128k/2M Window · Shift + Return for newline
        </span>
        <span className="mobile-only">
          <Shield size={12} className="text-cyan inline-shield" /> Aura ∞ can reason through complex logic. Shift+Enter for new line.
        </span>
      </div>
    </div>
  );
}
