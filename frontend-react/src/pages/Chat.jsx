import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, Archive, ArchiveRestore, X } from "lucide-react";

import ChatHeader from "../components/ChatHeader.jsx";
import Sidebar from "../components/Sidebar.jsx";
import Composer from "../components/Composer.jsx";
import EmptyState from "../components/EmptyState.jsx";
import MessageList from "../components/MessageList.jsx";
import SearchChatsDialog from "../components/SearchChatsDialog.jsx";
import ArchivedChatsDialog from "../components/ArchivedChatsDialog.jsx";
import DeleteChatDialog from "../components/DeleteChatDialog.jsx";
import SettingsDialog from "../components/SettingsDialog.jsx";
import MobileNav from "../components/MobileNav.jsx";
import Toast from "../components/Toast.jsx";

import { daysLeftLabel, formatDate } from "../lib/time.js";
import { useBackendStatus } from "../hooks/useBackendStatus.js";
import { api } from "../lib/api.js";

const newId = () => crypto.randomUUID();
const HISTORY_LIMIT = 12;

function downloadMarkdown(title, messages) {
  const lines = [`# ${title}`, ""];
  for (const message of messages) {
    const who = message.role === "user" ? "You" : "Aura Ultra ∞";
    const when = message.createdAt ? ` · ${new Date(message.createdAt).toLocaleString()}` : "";
    lines.push(`### ${who}${when}`, "", message.content, "");
  }
  const fileName =
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "aura-thread";

  const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/markdown" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${fileName}.md`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function Chat() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, model } = useBackendStatus();

  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [pending, setPending] = useState(false);
  const [waitingForAnalysis, setWaitingForAnalysis] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [error, setError] = useState("");
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("Aura Ultra ∞ v2.5");
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Dialogs
  const [searchOpen, setSearchOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [archived, setArchived] = useState({ items: [], retentionDays: 30, loading: false });
  const [openChatArchive, setOpenChatArchive] = useState(null);

  // Toast
  const [toast, setToast] = useState(null);
  const closeToast = useCallback(() => setToast(null), []);
  const showToast = (msg, actionLabel, onAction) =>
    setToast({ id: newId(), message: msg, actionLabel, onAction });

  const abortRef = useRef(null);
  const chatEpochRef = useRef(0);
  const skipHistoryLoadRef = useRef(null);

  const refreshConversations = useCallback(async () => {
    try {
      setConversations(await api.listConversations());
    } catch {
      // Backend status handles error UI
    }
  }, []);

  const refreshArchived = useCallback(async () => {
    setArchived((curr) => ({ ...curr, loading: true }));
    try {
      const data = await api.listArchived();
      setArchived({ items: data.items, retentionDays: data.retention_days, loading: false });
    } catch {
      setArchived((curr) => ({ ...curr, loading: false }));
    }
  }, []);

  useEffect(() => {
    refreshConversations();
    refreshArchived();
  }, [refreshConversations, refreshArchived]);

  // Keyboard shortcuts (⌘K search)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
      } else if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Load session from backend when URL sessionId changes
  useEffect(() => {
    chatEpochRef.current += 1;
    setError("");
    setMobileMenuOpen(false);

    if (!sessionId) {
      setMessages([]);
      setOpenChatArchive(null);
      return undefined;
    }
    if (skipHistoryLoadRef.current === sessionId) {
      skipHistoryLoadRef.current = null;
      return undefined;
    }

    let cancelled = false;
    setMessages([]);
    setOpenChatArchive(null);
    setLoadingHistory(true);
    api
      .getConversation(sessionId)
      .then((data) => {
        if (cancelled) return;
        setOpenChatArchive(data.archive ?? null);
        setMessages(
          data.items.map((item) => ({
            id: newId(),
            role: item.role,
            content: item.content,
            createdAt: item.created_at,
          }))
        );
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoadingHistory(false));

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  // Handle initialPrompt if passed from Landing Page
  useEffect(() => {
    const initialPrompt = location.state?.initialPrompt;
    if (initialPrompt && !sessionId && messages.length === 0 && !pending) {
      navigate(location.pathname, { replace: true, state: {} });
      sendMessage(initialPrompt);
    }
  }, [location.state, sessionId, messages.length, pending]);

  // Send message streaming logic
  const sendMessage = async (text) => {
    const message = text.trim();
    if (!message || pending) return;

    const epoch = chatEpochRef.current;
    const isCurrent = () => chatEpochRef.current === epoch;
    const requestSession = sessionId;

    const userMessage = {
      id: newId(),
      role: "user",
      content: message,
      createdAt: new Date().toISOString(),
    };
    const assistantId = newId();
    let assistantAdded = false;

    setMessages((curr) => [...curr, userMessage]);
    setError("");
    setPending(true);
    setWaitingForAnalysis(true);

    const controller = new AbortController();
    abortRef.current = controller;

    const startedAt = performance.now();
    let firstTokenMs = null;
    let buffered = "";
    let frame = 0;

    const updateAssistant = (change) =>
      setMessages((curr) => curr.map((item) => (item.id === assistantId ? change(item) : item)));

    const flush = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!buffered) return;
      const piece = buffered;
      buffered = "";
      updateAssistant((item) => ({ ...item, content: item.content + piece }));
    };

    try {
      const done = await api.analyzeStream(message, {
        sessionId: requestSession,
        signal: controller.signal,
        onAnalysis: ({ type, session_id, ...analysis }) => {
          if (!isCurrent()) return;
          assistantAdded = true;
          setWaitingForAnalysis(false);
          setMessages((curr) => [
            ...curr,
            {
              id: assistantId,
              role: "assistant",
              content: "",
              createdAt: new Date().toISOString(),
              analysis,
              streaming: true,
            },
          ]);
        },
        onToken: (piece) => {
          if (firstTokenMs === null) firstTokenMs = performance.now() - startedAt;
          buffered += piece;
          if (!frame) frame = requestAnimationFrame(flush);
        },
      });

      flush();
      const timing = { totalMs: performance.now() - startedAt, firstTokenMs };
      updateAssistant((item) => ({
        ...item,
        streaming: false,
        tokenUsage: done.token_usage ?? null,
        timing,
      }));

      if (isCurrent() && done.session_id !== requestSession) {
        skipHistoryLoadRef.current = done.session_id;
        navigate(`/chat/${done.session_id}`);
      }
      refreshConversations();
      if (isCurrent() && openChatArchive) {
        setOpenChatArchive(null);
        refreshArchived();
      }
    } catch (err) {
      flush();
      const stoppedByUser = err.name === "AbortError";
      if (assistantAdded) {
        updateAssistant((item) => ({
          ...item,
          streaming: false,
          [stoppedByUser ? "stopped" : "interrupted"]: true,
        }));
      } else {
        setMessages((curr) =>
          curr.map((item) => (item.id === userMessage.id ? { ...item, failed: true } : item))
        );
      }
      if (!stoppedByUser && isCurrent()) setError(err.message);
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setPending(false);
      setWaitingForAnalysis(false);
    }
  };

  const stopReply = () => abortRef.current?.abort();

  const handleRegenerate = (targetMsg) => {
    if (pending) return;
    const msgIndex = messages.findIndex((m) => m.id === targetMsg.id);
    let promptToReplay = "";
    if (msgIndex > 0) {
      const priorUserMsg = messages[msgIndex - 1];
      if (priorUserMsg?.role === "user") {
        promptToReplay = priorUserMsg.content;
      }
    }
    if (promptToReplay) {
      sendMessage(promptToReplay);
    }
  };

  const startNewChat = () => {
    setMobileMenuOpen(false);
    abortRef.current?.abort();
    setMessages([]);
    setError("");
    navigate("/chat");
  };

  const renameChat = async (id, title) => {
    const prev = conversations;
    setConversations((curr) =>
      curr.map((item) => (item.session_id === id ? { ...item, title } : item))
    );
    try {
      await api.renameConversation(id, title);
    } catch (err) {
      setConversations(prev);
      setError(err.message);
    }
  };

  const restoreChat = async (id, { quiet = false } = {}) => {
    try {
      await api.restoreConversation(id);
      if (id === sessionId) setOpenChatArchive(null);
      await Promise.all([refreshConversations(), refreshArchived()]);
      if (!quiet) showToast("Session restored.");
    } catch (err) {
      setError(err.message);
    }
  };

  const archiveChat = async (id, { fromDelete = false } = {}) => {
    try {
      await api.archiveConversation(id);
      setConversations((curr) => curr.filter((item) => item.session_id !== id));
      refreshArchived();
      if (id === sessionId) {
        startNewChat();
      }
      showToast(fromDelete ? "Session deleted." : "Session archived.", "Undo", () =>
        restoreChat(id, { quiet: true })
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const confirmDeleteForever = async () => {
    const id = deleteTarget.session_id;
    try {
      await api.deleteConversation(id);
      setDeleteTarget(null);
      await refreshArchived();
      if (id === sessionId) {
        startNewChat();
      }
      showToast("Session permanently deleted.");
    } catch (err) {
      setDeleteTarget(null);
      setError(err.message);
    }
  };

  const currentTitle =
    conversations.find((item) => item.session_id === sessionId)?.title ??
    (messages[0]?.content.slice(0, 50) || "Distributed Consensus & Raft");

  useEffect(() => {
    document.title = `${currentTitle} · Aura Ultra ∞`;
    return () => {
      document.title = "Aura ∞ — Intelligence Without Limits";
    };
  }, [currentTitle]);

  const showWelcome = messages.length === 0 && !loadingHistory && !pending;

  return (
    <div className="stitch-chat-workspace-root">
      <div
        className={`stitch-chat-shell ${sidebarHidden ? "sidebar-hidden" : ""} ${
          mobileMenuOpen ? "drawer-open" : ""
        }`}
      >
        {/* Left Sidebar (Desktop Images 4 & 5) */}
        <Sidebar
          conversations={conversations}
          currentSessionId={sessionId}
          status={status}
          onOpenSearch={() => {
            setMobileMenuOpen(false);
            setSearchOpen(true);
          }}
          onNewChat={startNewChat}
          onCollapse={() => setSidebarHidden(true)}
          onNavigate={() => setMobileMenuOpen(false)}
          onRename={renameChat}
          onArchive={(id) => archiveChat(id)}
          onDelete={(id) => archiveChat(id, { fromDelete: true })}
          archivedCount={archived.items.length}
          onOpenArchive={() => {
            setMobileMenuOpen(false);
            setArchiveOpen(true);
            refreshArchived();
          }}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        {/* Mobile Scrim */}
        <button
          type="button"
          className="stitch-sidebar-scrim"
          aria-label="Close menu"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Main Conversation Center */}
        <main className="stitch-main-conversation-panel">
          <ChatHeader
            title={currentTitle}
            isNewChat={showWelcome}
            sidebarHidden={sidebarHidden}
            onToggleSidebar={() => setSidebarHidden((h) => !h)}
            onOpenMenu={() => setMobileMenuOpen(true)}
            onNewChat={startNewChat}
            onOpenHistory={() => setSearchOpen(true)}
            onOpenSettings={() => setSettingsOpen(true)}
            onExport={() => downloadMarkdown(currentTitle, messages)}
          />

          <div className="stitch-chat-scroll-area">
            {error && (
              <div className="stitch-error-alert" role="alert">
                <AlertTriangle size={15} />
                <span>{error}</span>
                <button
                  type="button"
                  className="aura-icon-btn"
                  onClick={() => setError("")}
                  aria-label="Dismiss error"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {openChatArchive && !loadingHistory && (
              <div className="archived-banner" role="status">
                <Archive size={16} />
                <span>
                  This session is archived and scheduled for permanent deletion in {daysLeftLabel(openChatArchive.delete_at)} (
                  {formatDate(openChatArchive.delete_at)}). Sending a message restores it.
                </span>
                <button type="button" className="btn-line" onClick={() => restoreChat(sessionId)}>
                  <ArchiveRestore size={14} /> Restore
                </button>
              </div>
            )}

            {showWelcome ? (
              <EmptyState onPick={sendMessage} disabled={pending} />
            ) : loadingHistory ? (
              <div className="stitch-history-loading">
                <span className="stitch-loading-ring" />
                <span>Loading active reasoning thread…</span>
              </div>
            ) : (
              <MessageList
                messages={messages}
                waitingForAnalysis={waitingForAnalysis}
                onRegenerate={handleRegenerate}
                onPickStarter={sendMessage}
                onStop={stopReply}
              />
            )}
          </div>

          {/* Fixed Composer at bottom */}
          <div className="stitch-docked-composer-area">
            <Composer
              onSend={sendMessage}
              onStop={stopReply}
              busy={pending}
              selectedModel={selectedModel}
            />
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation (Images 1, 2, 3) */}
      <MobileNav
        activeTab="chat"
        onOpenHistory={() => setSearchOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      {/* Dialogs */}
      {searchOpen && (
        <SearchChatsDialog
          conversations={conversations}
          onClose={() => setSearchOpen(false)}
          onNewChat={() => {
            setSearchOpen(false);
            startNewChat();
          }}
          onSelect={(id) => {
            setSearchOpen(false);
            setMobileMenuOpen(false);
            if (id !== sessionId) navigate(`/chat/${id}`);
          }}
        />
      )}

      {archiveOpen && (
        <ArchivedChatsDialog
          items={archived.items}
          retentionDays={archived.retentionDays}
          loading={archived.loading}
          onClose={() => setArchiveOpen(false)}
          onRestore={(id) => restoreChat(id)}
          onOpen={(id) => {
            setArchiveOpen(false);
            if (id !== sessionId) navigate(`/chat/${id}`);
          }}
          onDeleteForever={(item) => setDeleteTarget(item)}
        />
      )}

      {deleteTarget && (
        <DeleteChatDialog
          title={deleteTarget.title}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={confirmDeleteForever}
        />
      )}

      <SettingsDialog
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        status={status}
        model={model}
      />

      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}
