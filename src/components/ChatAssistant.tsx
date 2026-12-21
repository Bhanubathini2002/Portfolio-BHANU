import React, { useEffect, useRef, useState } from "react";
import "../assets/styles/ChatAssistant.scss";
import { localAnswer, type AssistantLink } from "../chat/assistant";

/**
 * Bottom-right recruiter chat assistant.
 *
 * Two modes, same UI:
 * - Live mode: REACT_APP_CHAT_API_URL is set at build time to the VPS chat
 *   API (server/chat-api). Messages go there; the LLM URL and API key stay
 *   on the VPS and never reach this public frontend.
 * - Local mode (default): answers are computed in the browser from the same
 *   portfolio data the page renders (src/chat/assistant.ts), so the widget
 *   works on GitHub Pages with no server at all.
 * If the live API is configured but unreachable, the widget falls back to
 * local answers and says so, rather than failing in front of a recruiter.
 */

const API_URL = (process.env.REACT_APP_CHAT_API_URL || "").trim();
const MAX_CHARS = 6000;
const REQUEST_TIMEOUT_MS = 30000;

type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
  links?: AssistantLink[];
};

const GREETING: Message = {
  id: 0,
  role: "assistant",
  text:
    "Hi — I answer from Bhanu's portfolio. Ask about his projects or experience, " +
    "or paste a job description and I will map it against the evidence here, with live links.",
};

const SUGGESTIONS: { label: string; action: "send" | "paste-jd" }[] = [
  { label: "Show live projects", action: "send" },
  { label: "What has he built with agents and RAG?", action: "send" },
  { label: "Paste a job description — is he a fit?", action: "paste-jd" },
  { label: "How do I contact him?", action: "send" },
];

let nextId = 1;

/** Render plain text with clickable URLs. Never injects HTML. */
function renderText(text: string): React.ReactNode {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part, index) =>
    /^https?:\/\//.test(part) ? (
      <a key={index} href={part} target="_blank" rel="noreferrer">
        {part.replace(/^https?:\/\//, "")}
      </a>
    ) : (
      <React.Fragment key={index}>{part}</React.Fragment>
    )
  );
}

async function askLiveApi(message: string, history: Message[]): Promise<string> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        history: history
          .filter((entry) => entry.id !== GREETING.id)
          .slice(-8)
          .map((entry) => ({ role: entry.role, content: entry.text.slice(0, 2000) })),
      }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`chat api ${response.status}`);
    const data = (await response.json()) as { reply?: unknown; answer?: unknown };
    const reply = typeof data.reply === "string" ? data.reply : data.answer;
    if (typeof reply !== "string" || reply.trim() === "") throw new Error("empty reply");
    return reply.trim();
  } finally {
    window.clearTimeout(timer);
  }
}

function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, pending, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = async (raw: string) => {
    const text = raw.trim().slice(0, MAX_CHARS);
    if (!text || pending) return;
    const userMessage: Message = { id: nextId++, role: "user", text };
    const history = messages;
    setMessages((prev) => [...prev, userMessage]);
    setDraft("");
    setPending(true);
    try {
      if (API_URL) {
        try {
          const reply = await askLiveApi(text, history);
          setMessages((prev) => [...prev, { id: nextId++, role: "assistant", text: reply }]);
          return;
        } catch {
          const fallback = localAnswer(text);
          setMessages((prev) => [
            ...prev,
            {
              id: nextId++,
              role: "assistant",
              text: `${fallback.text}\n\n(The live assistant is unreachable right now, so this answer comes from the portfolio data on this page.)`,
              links: fallback.links,
            },
          ]);
          return;
        }
      }
      // Brief pause so the typing indicator reads naturally in local mode.
      await new Promise((resolve) => window.setTimeout(resolve, 300));
      const answer = localAnswer(text);
      setMessages((prev) => [
        ...prev,
        { id: nextId++, role: "assistant", text: answer.text, links: answer.links },
      ]);
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  };

  const onSuggestion = (suggestion: (typeof SUGGESTIONS)[number]) => {
    if (suggestion.action === "paste-jd") {
      inputRef.current?.focus();
      setDraft((current) => current || "");
      if (inputRef.current) {
        inputRef.current.placeholder = "Paste the job description here, then press Send…";
      }
      return;
    }
    void send(suggestion.label);
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void send(draft);
  };

  const onInputKey = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send(draft);
    }
  };

  if (!open) {
    return (
      <div className="chat-assistant">
        <button
          type="button"
          className="chat-launcher"
          onClick={() => setOpen(true)}
          aria-label="Ask about Bhanu — open chat assistant"
        >
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          Ask about Bhanu
        </button>
      </div>
    );
  }

  return (
    <div className="chat-assistant">
      <section className="chat-panel" aria-label="Chat assistant — ask about Bhanu">
        <header className="chat-head">
          <div>
            <b>Ask about Bhanu</b>
            <span>Projects, experience, or fit for a role</span>
          </div>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close chat assistant">
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="chat-messages" ref={scrollRef} aria-live="polite">
          {messages.map((message) => (
            <div key={message.id} className={`chat-msg chat-msg-${message.role}`}>
              <p>{renderText(message.text)}</p>
              {message.links && message.links.length > 0 && (
                <div className="chat-links">
                  {message.links.map((link) => (
                    <a
                      key={`${link.label}-${link.href}`}
                      href={link.href}
                      {...(link.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          {pending && (
            <div className="chat-msg chat-msg-assistant chat-typing" aria-label="Assistant is typing">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>

        {messages.length <= 1 && (
          <div className="chat-suggestions">
            {SUGGESTIONS.map((suggestion) => (
              <button key={suggestion.label} type="button" onClick={() => onSuggestion(suggestion)}>
                {suggestion.label}
              </button>
            ))}
          </div>
        )}

        <form className="chat-form" onSubmit={onSubmit}>
          <label className="chat-sr-only" htmlFor="chat-input">
            Ask about Bhanu, or paste a job description
          </label>
          <textarea
            id="chat-input"
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value.slice(0, MAX_CHARS))}
            onKeyDown={onInputKey}
            placeholder="Ask about projects, experience… or paste a job description"
            rows={2}
          />
          <button type="submit" className="chat-send" disabled={pending || draft.trim() === ""}>
            Send
          </button>
        </form>
        <p className="chat-note">
          {API_URL
            ? "Answers use this portfolio. Messages are sent to Bhanu's assistant server."
            : "Answers come from this portfolio, in your browser."}
        </p>
      </section>
    </div>
  );
}

export default ChatAssistant;
