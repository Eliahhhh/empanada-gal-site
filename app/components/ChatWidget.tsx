"use client";

import { useEffect, useRef, useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/app/lib/constants";

const GREETING =
  "Hey! Ask me about our empanada flavors, tamales, sauces, or how to order. 🫓";

const SUGGESTIONS = [
  "What flavors do you have?",
  "Any vegan options?",
  "Where can I find you?",
  "How do I order?",
];

type Message = { role: "user" | "assistant"; content: string };

function ChatBubbleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.383.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.248 0l-2.755-4.133a.39.39 0 0 0-.297-.17 48.9 48.9 0 0 1-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function XIcon({ size = 5 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={`h-${size} w-${size}`}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18 18 6M6 6l12 12"
      />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
    </svg>
  );
}

function renderContent(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\n)/).map((part, i) => {
    if (part === "\n") return <br key={i} />;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: GREETING },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // True only while it's just the initial greeting — no user messages yet
  const showSuggestions =
    messages.length === 1 && messages[0].role === "assistant";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 160);
      return () => clearTimeout(t);
    }
  }, [open]);

  async function sendMessage(quickText?: string) {
    const text = (quickText ?? input).trim();
    if (!text || loading) return;

    setInput("");
    const userMsg: Message = { role: "user", content: text };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setLoading(true);

    try {
      // Exclude the leading assistant greeting from the API call
      const apiMessages = newHistory.filter(
        (_, i) => !(i === 0 && newHistory[0].role === "assistant"),
      );

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      // The API returns JSON (instead of a streamed body) for handled error
      // cases, e.g. a missing server-side API key — surface that message
      // directly rather than falling through to the generic fallback below.
      if (res.headers.get("content-type")?.includes("application/json")) {
        const data = await res.json().catch(() => null);
        setLoading(false);
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              data?.error ??
              `Sorry, I'm having trouble connecting. Give us a call at ${PHONE_DISPLAY}!`,
          },
        ]);
        return;
      }

      if (!res.ok || !res.body) throw new Error("Bad response");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let firstChunk = true;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });

        if (firstChunk) {
          setLoading(false);
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: chunk },
          ]);
          firstChunk = false;
        } else {
          setMessages((prev) => {
            const last = prev[prev.length - 1];
            return [
              ...prev.slice(0, -1),
              { ...last, content: last.content + chunk },
            ];
          });
        }
      }

      if (firstChunk) setLoading(false);
    } catch {
      setLoading(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Sorry, I'm having trouble connecting. Give us a call at ${PHONE_DISPLAY}!`,
        },
      ]);
    }
  }

  return (
    <>
      {/* ── Chat panel ── */}
      <div
        className={`fixed bottom-24 right-4 z-[60] w-80 max-w-[calc(100vw-2rem)] origin-bottom-right overflow-hidden rounded-[20px] border-[1.5px] border-line bg-paper-2 shadow-[0_30px_60px_-20px_rgba(43,31,26,0.4)] transition-all duration-200 sm:bottom-[92px] sm:right-6 ${
          open
            ? "scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        }`}
        aria-label="Chat with Empanada Gal"
        aria-hidden={!open}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line bg-teal px-4 py-3 text-[#FFF9F2]">
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-widest">
              Empanada Gal
            </p>
            <p className="text-xs text-[#DCEFEF]">Ask us anything</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#DCEFEF] transition-colors hover:bg-[#FFF9F2]/15 hover:text-[#FFF9F2]"
          >
            <XIcon size={4} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex h-60 flex-col gap-3 overflow-y-auto px-4 py-4">
          {messages.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="flex justify-end">
                <div className="max-w-[85%] break-words rounded-2xl rounded-br-sm bg-marigold px-3 py-2 text-sm font-medium text-ink">
                  {m.content}
                </div>
              </div>
            ) : (
              <div key={i} className="flex justify-start">
                <div className="max-w-[85%] break-words rounded-2xl rounded-bl-sm bg-paper px-3 py-2 text-sm leading-relaxed text-ink">
                  {renderContent(m.content)}
                </div>
              </div>
            ),
          )}

          {/* Typing indicator */}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-paper px-4 py-3">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-soft [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-soft [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-soft" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Quick-reply suggestions — shown only before the first user message */}
        {showSuggestions && (
          <div className="border-t border-line px-3 pb-2 pt-2.5">
            <div className="grid grid-cols-2 gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="rounded-lg border border-teal/30 bg-teal/10 px-2 py-1.5 text-left text-xs leading-snug text-teal-deep transition-colors hover:bg-teal/20 active:bg-teal/30"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-line bg-paper-2 p-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex gap-2"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about flavors, sauces…"
              disabled={loading}
              autoComplete="off"
              className="min-h-11 min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink placeholder-ink-soft/70 outline-none transition focus:ring-1 focus:ring-teal disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-chili text-[#FFF9F2] transition-colors hover:brightness-110 disabled:opacity-40"
            >
              <SendIcon />
            </button>
          </form>
          <a
            href={PHONE_HREF}
            className="mt-2 block text-center text-[11.5px] text-ink-soft transition-colors hover:text-chili"
          >
            Prefer to talk? Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      {/* ── Toggle button ── */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Chat with us"}
        aria-expanded={open}
        className="fixed bottom-5 right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-chili text-[#FFF9F2] shadow-lg transition-all duration-200 hover:scale-105 hover:brightness-110 sm:right-6"
      >
        <span
          className={`absolute transition-all duration-200 ${open ? "scale-100 rotate-0 opacity-100" : "scale-50 rotate-90 opacity-0"}`}
        >
          <XIcon size={5} />
        </span>
        <span
          className={`absolute transition-all duration-200 ${open ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"}`}
        >
          <ChatBubbleIcon />
        </span>
      </button>
    </>
  );
}
