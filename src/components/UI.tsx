"use client";
import { useEffect, useRef, ReactNode, useState } from "react";
import { X } from "lucide-react";
import { motion } from "motion/react";
export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    const opener = document.activeElement;
    d.showModal();
    d.querySelector("input")?.focus();
    return () => {
      d.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      onKeyDown={(e) => {
        if (e.key !== "Tab" || e.defaultPrevented) return;
        const items = e.currentTarget.querySelectorAll<HTMLElement>(
          "button:not(:disabled),a[href],input",
        );
        const first = items[0],
          last = items[items.length - 1];
        if (document.activeElement === (e.shiftKey ? first : last)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }}
      ref={ref}
      aria-label={title}
      onCancel={close}
    >
      <button aria-label="Close" className="float-right" onClick={close}>
        <X />
      </button>
      <h3>{title}</h3>
      {children}
    </dialog>
  );
}
export function Heading({ children }: { children: ReactNode }) {
  return (
    <motion.h2
      initial={{ opacity: 0.5, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.h2>
  );
}
export function Print() {
  return (
    <button className="btn primary" onClick={() => window.print()}>
      Print / Save as PDF
    </button>
  );
}
export function Copy({ value }: { value?: string }) {
  const [label, set] = useState("");
  return (
    <button
      className="btn"
      onClick={async () => {
        const t = value || location.origin;
        try {
          await navigator.clipboard.writeText(t);
          set("Copied!");
          setTimeout(() => set(""), 2000);
        } catch {
          window.prompt("Copy this text", t);
        }
      }}
    >
      {label || (value ? "Copy email" : "Share portfolio")}
    </button>
  );
}
