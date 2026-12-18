import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Link as RouterLink } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ChatRole = "user" | "assistant";

type ChatItem = {
  id: string;
  role: ChatRole;
  content: string;
};

const STORAGE_KEY = "theruins-chat-v1";
const WHATSAPP_URL = "https://wa.me/919003863723";

const GREETING =
  "Hi 👋 I'm the **THERUINS assistant**. Ask me about **websites, apps, performance ads or business/WhatsApp automation** — pricing, timelines, or how to get started.";

const QUICK_REPLIES = [
  "What do you build?",
  "Website pricing",
  "App development",
  "WhatsApp automation",
  "How fast can you start?",
  "Talk to Senthil",
];

function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function greetingMessage(): ChatItem {
  return { id: "greeting", role: "assistant", content: GREETING };
}

/* ------------------------------------------------------------------ */
/* Minimal, safe rich-text renderer: **bold**, [label](url), bare URL  */
/* ------------------------------------------------------------------ */

const INLINE_RE =
  /(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\((?:https?:\/\/|\/)[^)\s]+\)|https?:\/\/[^\s<>()]+)/g;

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  INLINE_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  const linkClass =
    "font-medium text-[#F5C76A] underline decoration-[#F5C76A]/40 underline-offset-2 hover:decoration-[#F5C76A]";

  while ((match = INLINE_RE.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];

    if (token.startsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("[")) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (m) {
        const href = m[2];
        if (href.startsWith("/")) {
          nodes.push(
            <RouterLink key={key++} to={href} className={linkClass}>
              {m[1]}
            </RouterLink>,
          );
        } else {
          nodes.push(
            <a
              key={key++}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {m[1]}
            </a>,
          );
        }
      } else {
        nodes.push(token);
      }
    } else {
      // Bare URL — drop trailing sentence punctuation from the link.
      const trail = /[.,;:!?]+$/.exec(token)?.[0] ?? "";
      const url = trail ? token.slice(0, -trail.length) : token;
      nodes.push(
        <a
          key={key++}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} break-all`}
        >
          {url.replace(/^https?:\/\//, "")}
        </a>,
      );
      if (trail) nodes.push(trail);
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function renderRich(text: string): ReactNode {
  const lines = text.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`ul-${key++}`} className="my-1 list-disc space-y-1 pl-4">
        {listItems.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    const listMatch = /^\s*(?:[-*•]\s+)(.*)$/.exec(line);
    if (listMatch) {
      listItems.push(listMatch[1]);
      continue;
    }
    flushList();
    if (!line.trim()) {
      blocks.push(<div key={`sp-${key++}`} className="h-1.5" />);
      continue;
    }
    blocks.push(
      <p key={`p-${key++}`} className="whitespace-pre-wrap break-words">
        {renderInline(line)}
      </p>,
    );
  }
  flushList();
  return <>{blocks}</>;
}

/* ------------------------------------------------------------------ */
/* Widget                                                              */
/* ------------------------------------------------------------------ */

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatItem[]>(() => [greetingMessage()]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const streamingRef = useRef(false);
  const messagesRef = useRef<ChatItem[]>(messages);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Restore the conversation for this browser tab (client only).
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (m): m is ChatItem =>
              !!m &&
              typeof m === "object" &&
              (m as ChatItem).role !== undefined &&
              ((m as ChatItem).role === "user" || (m as ChatItem).role === "assistant") &&
              typeof (m as ChatItem).content === "string" &&
              (m as ChatItem).content.length > 0,
          );
          if (valid.length > 0) setMessages(valid.slice(-40));
        }
      }
    } catch {
      // Ignore unreadable storage.
    }
  }, []);

  // Persist messages.
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // Storage may be unavailable (private mode/quota) — chat still works.
    }
  }, [messages]);

  // Keep the latest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, streaming, open]);

  // Focus input on open; close on Escape.
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Abort any in-flight stream on unmount.
  useEffect(() => () => abortRef.current?.abort(), []);

  const appendDelta = useCallback((id: string, delta: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, content: m.content + delta } : m)),
    );
  }, []);

  const send = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || streamingRef.current) return;

      const userItem: ChatItem = { id: makeId(), role: "user", content: text };
      const replyId = makeId();

      // History sent to the API excludes the static greeting.
      const historyForApi = [
        ...messagesRef.current.filter((m) => m.id !== "greeting"),
        userItem,
      ].map((m) => ({ role: m.role, content: m.content }));
      setMessages((prev) => [...prev, userItem, { id: replyId, role: "assistant", content: "" }]);

      setInput("");
      setError(null);
      setStreaming(true);
      streamingRef.current = true;

      const controller = new AbortController();
      abortRef.current = controller;

      let received = false;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ messages: historyForApi }),
          signal: controller.signal,
        });

        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as { error?: string } | null;
          throw new Error(payload?.error || `Request failed (${response.status})`);
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (contentType.includes("application/json")) {
          const payload = (await response.json()) as { reply?: string };
          if (payload.reply) {
            received = true;
            appendDelta(replyId, payload.reply);
          }
        } else if (response.body) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let buffer = "";
          let finished = false;

          while (!finished) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const blocks = buffer.split(/\r?\n\r?\n/);
            buffer = blocks.pop() ?? "";

            for (const block of blocks) {
              const lines = block.split(/\r?\n/).filter((l) => l.startsWith("data:"));
              for (const line of lines) {
                const data = line.slice(5).trim();
                if (!data) continue;
                if (data === "[DONE]") {
                  finished = true;
                  reader.cancel().catch(() => {});
                  break;
                }
                try {
                  const event = JSON.parse(data) as { delta?: string };
                  if (typeof event.delta === "string" && event.delta.length > 0) {
                    received = true;
                    appendDelta(replyId, event.delta);
                  }
                } catch {
                  // Ignore unparseable frames.
                }
              }
              if (finished) break;
            }
          }
        }

        if (!received) {
          throw new Error("Empty reply");
        }
      } catch (err) {
        const aborted = controller.signal.aborted;
        if (aborted) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === replyId ? { ...m, content: m.content || "Chat cancelled." } : m,
            ),
          );
        } else {
          const message = err instanceof Error ? err.message : "Something went wrong";
          setError(message);
          setMessages((prev) =>
            prev.map((m) =>
              m.id === replyId
                ? {
                    ...m,
                    content:
                      m.content ||
                      `Sorry — I couldn't reply just now. Please retry, or WhatsApp **+91 9003863723** / use the [contact form](/contact).`,
                  }
                : m,
            ),
          );
        }
      } finally {
        setStreaming(false);
        streamingRef.current = false;
        abortRef.current = null;
      }
    },
    [appendDelta],
  );

  const resetChat = useCallback(() => {
    abortRef.current?.abort();
    setMessages([greetingMessage()]);
    setInput("");
    setError(null);
    setStreaming(false);
    streamingRef.current = false;
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void send(input);
    }
  };

  const showQuickReplies = messages.filter((m) => m.role === "user").length === 0;

  return (
    <>
      {/* Floating launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close THERUINS chat assistant" : "Open THERUINS chat assistant"}
        aria-expanded={open}
        aria-controls="theruins-chat-panel"
        className={cn(
          "fixed bottom-4 right-4 z-[80] sm:bottom-6 sm:right-6",
          "flex h-14 w-14 items-center justify-center rounded-full",
          "border border-[#F5C76A]/50 bg-gradient-to-br from-[#F5C76A] to-[#c9993a] text-[#17130a]",
          "shadow-[0_10px_36px_-6px_rgba(245,199,106,0.65)] transition-transform duration-200",
          "hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C76A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a0f]",
          open && "rotate-90",
        )}
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        )}
        {!open && (
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#070a0f] bg-emerald-400"
          />
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <section
          id="theruins-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="theruins-chat-title"
          data-streaming={streaming ? "true" : "false"}
          className={cn(
            "fixed z-[80] flex flex-col overflow-hidden rounded-2xl",
            "right-3 left-3 bottom-[84px] sm:left-auto sm:right-6 sm:bottom-[92px] sm:w-[392px]",
            "h-[min(72dvh,600px)] sm:h-[min(620px,calc(100dvh-120px))] sm:max-h-[620px]",
            "border border-[rgba(245,199,106,0.28)] bg-[rgba(11,14,20,0.97)] text-white",
            "shadow-[0_28px_80px_-14px_rgba(0,0,0,0.9)] backdrop-blur-xl",
          )}
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-gradient-to-r from-[rgba(245,199,106,0.12)] to-transparent px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5C76A]/40 bg-[#F5C76A]/15 text-[#F5C76A]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div
                  id="theruins-chat-title"
                  className="truncate font-display text-sm font-semibold leading-tight text-white"
                >
                  THERUINS Assistant
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#F5C76A]/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Online · instant answers
                </div>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Start a new chat"
                title="New chat"
                className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C76A]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  launcherRef.current?.focus();
                }}
                aria-label="Close chat"
                className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C76A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div
            ref={listRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
            aria-label="Conversation"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((message) => {
              const isUser = message.role === "user";
              const isEmptyAssistant = !isUser && message.content.length === 0;
              if (isEmptyAssistant) {
                return (
                  <div key={message.id} className="flex justify-start">
                    <div
                      className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.045)] px-3.5 py-3 text-[#F5C76A]"
                      aria-label="Assistant is typing"
                    >
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5C76A]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5C76A] [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5C76A] [animation-delay:300ms]" />
                    </div>
                  </div>
                );
              }
              return (
                <div
                  key={message.id}
                  className={cn("flex", isUser ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed",
                      isUser
                        ? "rounded-br-md bg-[#F5C76A] font-medium text-[#17130a]"
                        : "rounded-bl-md border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.045)] text-white/90",
                    )}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap break-words">{message.content}</p>
                    ) : (
                      renderRich(message.content)
                    )}
                  </div>
                </div>
              );
            })}

            {showQuickReplies && !streaming && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_REPLIES.map((reply) => (
                  <button
                    key={reply}
                    type="button"
                    onClick={() => void send(reply)}
                    className="rounded-full border border-[rgba(245,199,106,0.32)] bg-[rgba(245,199,106,0.06)] px-3 py-1.5 text-[11.5px] font-medium text-[#F5C76A] transition-colors hover:border-[#F5C76A]/70 hover:bg-[rgba(245,199,106,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C76A]"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Composer */}
          <div className="border-t border-[var(--border-subtle)] px-3 pb-3 pt-2.5">
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <label htmlFor="theruins-chat-input" className="sr-only">
                Message THERUINS assistant
              </label>
              <textarea
                id="theruins-chat-input"
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about pricing, timeline, services…"
                autoComplete="off"
                className="max-h-24 min-h-[42px] flex-1 resize-none rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.04)] px-3 py-2.5 text-sm leading-snug text-white placeholder:text-[var(--text-muted)] focus:border-[#F5C76A]/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || streaming}
                aria-label="Send message"
                className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#F5C76A] text-[#17130a] transition-colors hover:bg-[#e6b855] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C76A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e14]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <div className="mt-2 flex items-center justify-between gap-2 text-[10px] leading-tight text-[var(--text-muted)]">
              <span>AI assistant — may be inaccurate. For a firm quote:</span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-0.5 font-mono uppercase tracking-wide text-[#F5C76A] hover:underline"
              >
                WhatsApp
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
