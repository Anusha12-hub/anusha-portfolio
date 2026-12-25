import { Profiles, Resources } from "./Resources";
import { existsSync } from "node:fs";
import Link from "next/link";
import { Print } from "./UI";
import {
  profile as p,
  skills,
  leadership,
  experience,
  certs,
  projects,
  education,
} from "@/data/portfolio";
export default function Resume({ quick = false }: { quick?: boolean }) {
  const pdf = existsSync("public" + p.resume);
  return (
    <main className="paper resume">
      <div className="row actions">
        <Print />
        {quick && <Link href="/resume">View Resume</Link>}
        {pdf && (
          <>
            <a href={p.resume} target="_blank">
              Open PDF
            </a>
            <a href={p.resume} download>
              Download Resume
            </a>
          </>
        )}
      </div>
      <h1>{p.name}</h1>
      {quick && <Profiles />}
      <b>{p.headline}</b>
      <div>{p.sub}</div>
      <p>
        <a href={"mailto:" + p.email}>{p.email}</a> · {p.location} {p.phone}
      </p>
      <p>{quick ? p.status : p.summary}</p>
      <h3>Education</h3>
      {education.slice(0, quick ? 1 : 3).map(([t, l, d, g]) => (
        <p key={t}>
          <b>{g}</b> · {t} · {l} · {d}
        </p>
      ))}
      <h3>Technical skills</h3>
      {quick
        ? Array.from(
            new Set(
              skills.slice(0, 5).flatMap(([, , items]) => items.split(", ")),
            ),
          ).join(", ")
        : skills.map(([t, k, s]) => (
            <div key={t}>
              <b>{t}</b> ({k}) · {s}
            </div>
          ))}
      <h3>Featured projects</h3>
      {projects.map((x) => (
        <p key={x.name}>
          <Link href={"/projects/" + x.slug}>{x.name} ↗</Link> ·{" "}
          {quick
            ? x.title + " · " + x.tech.split(", ").slice(0, 4).join(", ")
            : x.solution}
          {quick && <Resources project={x} />}
        </p>
      ))}
      {[experience, leadership].map((group, i) => (
        <div key={i}>
          <h3>{i ? "Leadership" : "Experience"}</h3>
          {group.map(([n, r, t]) => (
            <p key={n}>
              <b>{n}</b> · {r}
              {(!quick || r === "InternPe") && " — " + t}
            </p>
          ))}
        </div>
      ))}
      <h3>ServiceNow certifications</h3>
      {certs.map((c) => (
        <div key={c.code}>
          <b>{c.code}</b> · {c.title} · {c.category}
        </div>
      ))}
    </main>
  );
}
