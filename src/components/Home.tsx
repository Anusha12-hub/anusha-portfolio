"use client";
import { useState, useEffect } from "react";
import { Resources, Credentials, Profiles } from "./Resources";
import { certificate } from "@/lib/links";
import {
  Database,
  Braces,
  Boxes,
  Globe,
  Network,
  Server,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  FileText,
  Mail,
  BadgeCheck,
  ChevronRight,
  BriefcaseBusiness,
  Layers,
  CodeXml,
  Workflow,
  Users,
  BookOpen,
  GraduationCap,
  Megaphone,
  HeartHandshake,
  Search,
} from "lucide-react";
import {
  profile as p,
  certs,
  projects,
  skills,
  education,
  experience,
  leadership,
  sections,
} from "@/data/portfolio";
import Diagram from "./Workflow";
import { Modal, Heading, Copy } from "./UI";
import Contact from "./Contact";
function Role() {
  const [index, set] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => set((x) => (x + 1) % p.roles.length), 4500);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="role">
      <span key={index}>{p.roles[index]}</span>
    </div>
  );
}
function Hero() {
  return (
    <section id="home">
      <div className="hero">
        <div className="intro">
          <div className="eyebrow">
            <i />
            Hello, I&apos;m
          </div>
          <h1>
            {p.name.split(" ").slice(0, -1).join(" ")}{" "}
            <em>
              {p.name.split(" ").at(-1)}
              <svg aria-hidden viewBox="0 0 300 25">
                <path d="M3 21Q139 -6 295 12Q144 4 3 24Z" fill="currentColor" />
              </svg>
            </em>
          </h1>
          <Role />
          <div className="specialties">{p.sub}</div>
          <p>{p.intro}</p>
          <div className="row">
            <a
              className="btn primary"
              href="#projects"
              onPointerMove={(e) => {
                if (
                  e.pointerType !== "mouse" ||
                  matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  return;
                const el = e.currentTarget,
                  r = el.getBoundingClientRect();
                el.style.translate =
                  (e.clientX - r.left - r.width / 2) * 0.065 +
                  "px " +
                  (e.clientY - r.top - r.height / 2) * 0.12 +
                  "px";
              }}
              onPointerLeave={(e) =>
                e.currentTarget.style.removeProperty("translate")
              }
            >
              View My Projects <ArrowUpRight />
            </a>
            <Link className="btn" href="/resume">
              <FileText />
              View Resume
            </Link>
            <a className="plain" href="#contact">
              Contact Me <ArrowRight />
            </a>
          </div>
          <div className="hero-links">
            {p.github && (
              <a
                className="quick profile-icon"
                target="_blank"
                rel="noopener noreferrer"
                href={p.github}
                aria-label="GitHub"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M9 21v-4c-4 0-7-2-7-7 0-2 1-3 2-4L4 2l5 2h6l5-2v4c1 1 2 2 2 4 0 5-3 7-7 7v4M9 20c-5 1-4-3-7-3" />
                </svg>
              </a>
            )}
            {p.linkedin && (
              <a
                className="quick profile-icon"
                target="_blank"
                rel="noopener noreferrer"
                href={p.linkedin}
                aria-label="LinkedIn"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <circle cx="5" cy="5" r="2" />
                  <path d="M3 9h4v12H3zm7 0h4v2q6-6 8 1v9h-4v-7q-2-4-4 0v7h-4z" />
                </svg>
              </a>
            )}
            <Link className="quick" href="/recruiter">
              <BriefcaseBusiness />
              <span>Recruiter quick view</span>
              <ChevronRight />
            </Link>
          </div>
        </div>
        <Diagram />
      </div>
      <div className="strip">
        {(
          [
            [CodeXml, "Java", "and Full Stack Development", "skills"],
            [BookOpen, "8.83", "Academic CGPA", "education"],
            [Layers, projects.length, "Featured Projects", "projects"],
            [GraduationCap, "B.Tech CSE", "2027", "education"],
          ] as const
        ).map(([Icon, value, label, id]) => (
          <a key={label} href={"#" + id}>
            <Icon />
            <div>
              <strong>{value}</strong>
              <small>{label}</small>
            </div>
          </a>
        ))}
      </div>
      <a className="scroll" href="#about">
        <ArrowDown /> Scroll to explore
      </a>
    </section>
  );
}
function Certifications() {
  const [active, set] = useState<(typeof certs)[number]>();
  return (
    <section id="certifications">
      <Heading>Certifications</Heading>
      <div className="three certificates">
        {certs.map((c) => (
          <article key={c.code} className="panel credential">
            <button className="award" onClick={() => set(c)}>
              <ArrowUpRight className="float-right" />
              <span className="eyebrow">{c.category}</span>
              <strong>
                <BadgeCheck />
                {c.code}
              </strong>
              {c.issuer} {c.title}
            </button>
            <Credentials item={c} />
          </article>
        ))}
      </div>
      {active && (
        <Modal title={"ServiceNow " + active.code} close={() => set(undefined)}>
          <small>Issued {active.issued}</small>
          <h4>{active.title}</h4>
          <p>{active.description}</p>
          {certificate(active.file)?.startsWith("/") &&
            !active.file.toLowerCase().endsWith(".pdf") && (
              <Image
                src={active.file}
                alt={active.title}
                width={600}
                height={440}
                unoptimized
              />
            )}
          <Credentials item={active} />
        </Modal>
      )}
    </section>
  );
}
function Projects() {
  const [q, set] = useState("");
  const hits = projects.filter((x) =>
    [x.name, x.title, x.category, x.tech, x.features]
      .join(" ")
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  return (
    <section id="projects">
      <Heading>Featured projects</Heading>
      <label className="search">
        <Search />
        <input
          type="search"
          aria-label="Search projects"
          placeholder="Search projects or technologies"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      {!hits.length && <p role="status">No matches. Try Java or Flow Designer.</p>}
      {hits.map((x) => (
        <article className={"panel two project " + x.kind} key={x.slug}>
          <div>
            {x.image ? (
              <Image
                src={x.image}
                alt={x.name + " landing page"}
                width={840}
                height={510}
                unoptimized
              />
            ) : (
              <div className="concept">
                <small>Conceptual workflow</small>
                {x.nodes.map(([n], i) => (
                  <div key={n}>
                    <span>0{i + 1}</span> {n}
                    <ChevronRight />
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <small>{x.category}</small>
            <h3>{x.name}</h3>
            <h4>{x.title}</h4>
            <p>{x.solution}</p>
            <p>{x.tech}</p>
            <div className="row">
              <Link className="btn primary" href={"/projects/" + x.slug}>
                Explore case study <ArrowUpRight />
              </Link>
              <Resources project={x} />{" "}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
function Skills() {
  const [filter, set] = useState("All");
  return (
    <section id="skills">
      <Heading>Technical skills</Heading>
      <div className="row">
        {["All", ...skills.map((s) => s[0])].map((x) => (
          <button
            className="chip"
            key={x}
            aria-pressed={filter === x}
            onClick={() => set(x)}
          >
            {x}
          </button>
        ))}
      </div>
      <div className="two my-6">
        {skills
          .filter(([s]) => filter === "All" || filter === s)
          .map(([s, k, t]) => (
            <details
              className="panel"
              data-category={skills.findIndex((v) => v[0] === s)}
              key={s}
            >
              <summary>
                {[Braces, Boxes, Globe, Server, Database, Wrench].map(
                  (Icon, i) => (skills[i][0] === s ? <Icon key={s} /> : null),
                )}
                {s}
              </summary>
              <small>{k}</small>
              <p>{t}</p>
            </details>
          ))}
      </div>
      <div className="panel">
        <h3>How the pieces connect</h3>
        <div className="map">
          {[
            "React UI",
            "REST API",
            "JWT checks",
            "Spring Boot",
            "PostgreSQL",
          ].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className="map">
          {[
            "Queue update",
            "WebSocket signal",
            "Authorized API request",
            "React refresh",
          ].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <main>
      <Hero />
      <section id="about">
        <Heading>About me</Heading>
        <div className="two">
          <div className="panel">
            {p.photo && (
              <Image src={p.photo} alt={p.name} width={140} height={160} />
            )}
            <h3>{p.tag}</h3>
            {p.about.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className="stats">
            {[
              ["2027", "Expected graduation"],
              ["8.83", "Academic CGPA"],
              ["2", "Featured projects"],
              ["1", "Full stack development internship"],
            ].map(([n, l]) => (
              <div className="panel" key={l}>
                <em>{n}</em>
                {l}
              </div>
            ))}
          </div>
        </div>
        <div className="five">
          {[Layers, CodeXml, Network, Workflow, BookOpen, Users].map(
            (Icon, i) => (
              <div key={i} className="panel">
                <Icon />
                {
                  [
                    "Software Development",
                    "Java Programming",
                    "Full Stack Development",
                    "Problem Solving",
                    "Continuous Learning",
                    "Leadership and Collaboration",
                  ][i]
                }
              </div>
            ),
          )}
        </div>
      </section>
      <Projects />
      <Skills />
      <section id="experience">
        <Heading>Experience</Heading>
        <div className="timeline">
          {experience.map(([title, place, text]) => (
            <article key={title}>
              <small>{place}</small>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="education">
        <Heading>Education</Heading>
        <div className="timeline">
          {education.map(([title, place, date, grade]) => (
            <article key={title}>
              <small>{date}</small>
              <h3>{title}</h3>
              <p>{place}</p>
              <b>{grade}</b>
            </article>
          ))}
        </div>
      </section>
      <Certifications />
      <section id="leadership">
        <Heading>Leadership and activities</Heading>
        <div className="three">
          {leadership.map(([n, r, t], i) => {
            const Icon = [GraduationCap, Megaphone, HeartHandshake][i];
            return (
              <div className="panel" key={n}>
                <Icon />
                <h3>{n}</h3>
                <b>{r}</b>
                <p>{t}</p>
              </div>
            );
          })}
        </div>
        <div className="panel my-10">
          <h3>{p.headline}</h3>
          <p>{p.sub}</p>
          <Link className="btn" href="/resume">
            View Resume <FileText />
          </Link>
        </div>
      </section>
      <section id="contact">
        <Heading>Contact me</Heading>
        <div className="two">
          <div>
            <h3>Let’s work together.</h3>
            <p>{p.contact}</p>
            <a className="plain" href={"mailto:" + p.email}>
              <Mail />
              {p.email}
            </a>
            {p.phone && <p>{p.phone}</p>}
            <div className="row my-6">
              <Copy value={p.email} />
              <Copy />
              <Profiles />
            </div>
          </div>
          <Contact />
        </div>
      </section>
      <footer>
        <div className="row mb-6">
          {sections.map((s) => (
            <a key={s} href={"#" + s.toLowerCase()}>
              {s}
            </a>
          ))}
        </div>
        <Profiles />
        {p.name} · {p.location}
      </footer>
    </main>
  );
}
