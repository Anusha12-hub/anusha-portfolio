"use client";
import { useState, useEffect, useRef } from "react";
import { Minus, Send, Trash2 } from "lucide-react";
import { answers, ask } from "@/lib/knowledge";
import { Modal } from "./UI";
const commands = ["help", ...Object.keys(answers), "theme", "clear"];
const suggestions = [
  "Tell me about Anusha.",
  "Which ServiceNow certifications does she hold?",
  "What is her Java development experience?",
  "Explain the QueueLess project.",
  "Explain her ServiceNow project.",
  "What is her current CGPA?",
  "What internship has she completed?",
  "What roles is she targeting?",
  "How can I contact her?",
];
export default function Tools({
  terminal,
  close,
  minimize,
  theme,
  hidden,
}: {
  hidden: boolean;
  terminal: boolean;
  close: () => void;
  minimize: () => void;
  theme: () => void;
}) {
  const [log, save] = useState<[string, string, string?][]>([]),
    [q, type] = useState(""),
    [index, at] = useState(0),
    [busy, set] = useState(false);
  const box = useRef<HTMLDivElement>(null),
    timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [log, busy]);
  function clear() {
    clearTimeout(timer.current);
    save([]);
    at(0);
    set(false);
    type("");
  }
  function run(value: string) {
    const key = value.trim().toLowerCase();
    if (!key || busy) return;
    type("");
    if (terminal) {
      if (key === "clear") return clear();
      if (key === "theme") theme();
      const [a, url] =
        key === "theme"
          ? ["Theme switched"]
          : key === "help"
            ? [commands.join(" · ")]
            : Object.hasOwn(answers, key)
              ? answers[key]
              : ["Unknown command. Type help."];
      save([...log, [key, a, url]]);
      at(log.length + 1);
    } else {
      set(true);
      save([...log, [value, ""]]);
      timer.current = setTimeout(() => {
        save([...log, [value, ...ask(key, log.at(-1)?.[2])]]);
        set(false);
      }, 370);
    }
  }
  if (hidden) return null;
  return (
    <Modal
      title={terminal ? "Anusha's Dev Console" : "Ask Anusha"}
      close={close}
    >
      <div className={terminal ? "console" : ""}>
        {terminal ? (
          <p>Type help · ↑ ↓ history · Tab completes a command</p>
        ) : (
          <>
            <p>Your guide to Anusha&apos;s professional profile.</p>
            <small>Knowledge-based assistant · Local only</small>
          </>
        )}
        <div className="chat" ref={box} role="log">
          {!terminal &&
            !log.length &&
            suggestions.map((s) => (
              <button className="chip" key={s} onClick={() => run(s)}>
                {s}
              </button>
            ))}
          {log.map(([question, a, url], i) => (
            <div key={i}>
              <b>
                {terminal ? "$ " : ""}
                {question}
              </b>
              <p>
                {a || <span className="animate-pulse">Typing…</span>}{" "}
                {url && (
                  <a
                    href={url}
                    target={
                      url.startsWith("https:") ||
                      url.startsWith("/certificates/")
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    onClick={close}
                  >
                    Open ↗
                  </a>
                )}
              </p>
            </div>
          ))}
        </div>
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault();
            run(q);
          }}
        >
          <input
            autoFocus
            aria-label={terminal ? "Command" : "Question"}
            placeholder={terminal ? "help" : "Ask a question…"}
            maxLength={300}
            value={q}
            onChange={(e) => type(e.target.value)}
            onKeyDown={(e) => {
              if (!terminal) return;
              if (e.key === "Tab" && !e.shiftKey && q) {
                const match = commands.find((c) => c.startsWith(q) && q !== c);
                if (match) {
                  e.preventDefault();
                  type(match);
                }
              }
              if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                e.preventDefault();
                const i = Math.min(
                  log.length,
                  Math.max(0, index + (e.key === "ArrowUp" ? -1 : 1)),
                );
                at(i);
                type(log[i]?.[0] || "");
              }
            }}
          />
          <button aria-label="Send" disabled={busy}>
            <Send />
          </button>
          <button type="button" aria-label="Clear conversation" onClick={clear}>
            <Trash2 />
          </button>
          {!terminal && (
            <button type="button" aria-label="Minimize" onClick={minimize}>
              <Minus />
            </button>
          )}
        </form>
      </div>
    </Modal>
  );
}
