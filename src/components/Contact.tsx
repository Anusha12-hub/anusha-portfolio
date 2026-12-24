"use client";
import { useState } from "react";
import { schema } from "@/lib/contact";
import { profile } from "@/data/portfolio";
export default function Contact() {
  const [busy, set] = useState(false),
    [status, say] = useState(""),
    [draft, link] = useState(""),
    [error, mark] = useState("");
  return (
    <form
      className="panel"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const result = schema.safeParse(
          Object.fromEntries(new FormData(e.currentTarget)),
        );
        link("");
        mark("");
        if (!result.success) {
          const issue = result.error.issues[0],
            key = String(issue.path[0]);
          mark(key);
          say(key + " — " + issue.message);
          (e.currentTarget.elements.namedItem(key) as HTMLElement)?.focus();
          return;
        }
        set(true);
        say("Checking delivery…");
        const { name, email, subject, message } = result.data;
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(result.data),
          });
          if (res.status === 202) {
            say("Message accepted by the email provider.");
            return;
          }
          say(
            res.status === 503
              ? "Email delivery isn’t configured. Open the draft and send it in your email app."
              : "Delivery unconfirmed. You can email me directly.",
          );
        } catch {
          say("Connection failed. Delivery unconfirmed.");
        } finally {
          set(false);
        }
        link(
          "mailto:" +
            profile.email +
            "?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(message + "\n\n" + name + " · " + email),
        );
      }}
    >
      {["Name", "Email", "Subject", "Message"].map((l) => {
        const props = {
          name: l.toLowerCase(),
          required: true,
          "aria-invalid": l.toLowerCase() === error,
        };
        return (
          <label key={l}>
            {l}
            {l === "Message" ? (
              <textarea {...props} rows={4} />
            ) : (
              <input {...props} type={l === "Email" ? "email" : "text"} />
            )}
          </label>
        );
      })}
      <button disabled={busy} className="btn primary">
        {busy ? "Working…" : "Send message"}
      </button>
      <p role="status">{status}</p>
      {draft && (
        <a className="btn" href={draft}>
          Open email draft
        </a>
      )}
    </form>
  );
}
