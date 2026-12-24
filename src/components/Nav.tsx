"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  Sun,
  Moon,
  Terminal,
  Menu,
  X,
  ArrowUp,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
const Tools = dynamic(() => import("./Tools"));
const sections = [
  "Home",
  "About",
  "Certifications",
  "Projects",
  "Skills",
  "Experience",
  "Contact",
];
export default function Nav() {
  const [tool, open] = useState(""),
    [menu, toggle] = useState(false),
    [light, set] = useState(true),
    [current, highlight] = useState("Home"),
    [progress, move] = useState(0);
  function theme() {
    const on = !document.documentElement.classList.toggle("dark");
    set(on);
    try {
      localStorage.theme = on ? "light" : "dark";
    } catch {}
  }
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      set(!document.documentElement.classList.contains("dark"));
      scroll();
    });
    function scroll() {
      const amount =
        scrollY /
        Math.max(1, document.documentElement.scrollHeight - innerHeight);
      move(amount);
      if (!document.getElementById("home")) {
        highlight("");
        return;
      }
      if (scrollY < 5) {
        highlight("Home");
        return;
      }
      highlight(
        amount >= 0.99
          ? "Contact"
          : sections
              .filter(
                (s) =>
                  (document
                    .getElementById(s.toLowerCase())
                    ?.getBoundingClientRect().top ?? Infinity) < 180,
              )
              .at(-1) || "",
      );
    }
    function keyboard(e: KeyboardEvent) {
      if (e.key === "Escape") toggle(false);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("terminal");
      }
    }

    const observer = new ResizeObserver(scroll);
    observer.observe(document.body);
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", keyboard);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", keyboard);
    };
  }, []);
  return (
    <>
      <header className={progress > 0.02 ? "scrolled" : ""}>
        <div className="progress" style={{ width: progress * 100 + "%" }} />
        <nav>
          <Link aria-label="Anusha Posa home" href="/#home">
            <Image src="/icon.svg" width={45} height={34} alt="AP" />
          </Link>
          <div className={"links " + (menu ? "show" : "")}>
            {sections.map((s) => (
              <Link
                href={"/#" + s.toLowerCase()}
                key={s}
                onClick={() => toggle(false)}
                aria-current={current === s ? "location" : undefined}
              >
                {s}
              </Link>
            ))}
          </div>
          <div className="row">
            <button
              aria-label="Developer terminal"
              title="Dev Console (Ctrl / Cmd + K)"
              onClick={() => open("terminal")}
            >
              <Terminal />
            </button>
            <button aria-label="Switch theme" onClick={theme}>
              {light ? <Moon /> : <Sun />}
            </button>
            <Link href="/resume" className="btn primary">
              Resume <ArrowUpRight />
            </Link>
            <button
              className="hamburger"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
      </header>
      <aside>
        {progress > 0.16 && (
          <button
            aria-label="Back to top"
            onClick={() => window.scrollTo(0, 0)}
          >
            <ArrowUp />
          </button>
        )}
        <button
          className="ask"
          title="Ask Anusha"
          aria-label="Ask Anusha"
          onClick={() => open("chat")}
        >
          <MessageCircle />
          <span>Ask Anusha</span>
        </button>
      </aside>
      {tool && (
        <Tools
          key={tool === "terminal" ? "term" : "chat"}
          terminal={tool === "terminal"}
          close={() => open("")}
          minimize={() => open("hidden")}
          theme={theme}
          hidden={tool === "hidden"}
        />
      )}
    </>
  );
}
