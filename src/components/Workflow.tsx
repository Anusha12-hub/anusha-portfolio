"use client";
import {
  UserRound,
  Database,
  ShieldCheck,
  Workflow,
  CodeXml,
  Zap,
  X,
} from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/portfolio";
import { useState } from "react";
const points = [
  [
    "User Request",
    "A React form sends a request to a REST API, such as a booking for a service counter.",
    UserRound,
    102,
    127,
  ],
  [
    "Application Logic",
    "A Java service in Spring Boot checks the request and applies rules such as ticket eligibility.",
    CodeXml,
    300,
    55,
  ],
  [
    "Automation",
    "An application workflow can recalculate wait estimates when a ticket is called.",
    Workflow,
    498,
    127,
  ],
  [
    "Access Control",
    "Authentication identifies the user. The API checks their permissions before returning private data.",
    ShieldCheck,
    102,
    343,
  ],
  [
    "Database",
    "SQL queries read and update persistent records in a database such as PostgreSQL.",
    Database,
    300,
    415,
  ],
  [
    "Response",
    "A WebSocket signal can prompt React to request the latest status from the API.",
    Zap,
    498,
    343,
  ],
] as const;
export default function Diagram() {
  const [selected, set] = useState<number | null>(null);
  return (
    <div className="architecture" aria-label="Interactive workflow">
      <svg viewBox="0 0 600 490" aria-hidden>
        <g stroke="currentColor" fill="none">
          <ellipse
            cx="300"
            cy="245"
            rx="272"
            ry="156"
            transform="rotate(-31 300 245)"
          />
          <ellipse
            cx="300"
            cy="245"
            rx="258"
            ry="162"
            transform="rotate(37 300 245)"
            strokeDasharray="4 7"
          />
          <circle cx="300" cy="245" r="190" />
          <circle cx="300" cy="245" r="139" strokeDasharray="2 6" />
        </g>
        {points.map(([label, , , x, y], i) => {
          const d =
            "M" +
            x +
            " " +
            y +
            " Q " +
            (x + 300) / 2 +
            " " +
            (y + (i % 2 ? 55 : -55)) +
            " 300 245";
          return (
            <g key={label}>
              <path
                d={d}
                fill="none"
                stroke="currentColor"
                strokeDasharray="5 5"
              />
              <circle className="signal" r="4" fill="var(--accent)">
                <animateMotion
                  path={d}
                  dur={3 + i * 0.31 + "s"}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          );
        })}
        {[
          [155, 52, 1],
          [405, 356, 0.8],
          [535, 242, 0.6],
          [182, 300, 0.55],
          [467, 57, 0.5],
        ].map(([x, y, z]) => (
          <path
            key={x}
            transform={"translate(" + x + " " + y + ") scale(" + z + ")"}
            d="M0 -16Q1 0 14 0Q1 1 0 16Q-1 1 -14 0Q-1 -1 0 -16"
            fill="var(--accent)"
          />
        ))}
      </svg>
      <div className="pearl">
        {profile.photo ? (
          <Image src={profile.photo} fill alt={profile.name} />
        ) : (
          "AP"
        )}
      </div>
      <i className="bead" />
      <i className="bead" />
      <i className="bead" />
      {points.map(([label, , Icon, x, y], i) => (
        <button
          key={label}
          className="node"
          style={{ left: x / 6 + "%", top: y / 4.9 + "%" }}
          aria-pressed={selected === i}
          onClick={() => set(selected === i ? null : i)}
        >
          <Icon />
          <span>{label}</span>
        </button>
      ))}
      {selected !== null && (
        <button className="explain panel" onClick={() => set(null)}>
          <X size={16} />
          <strong>{points[selected][0]}</strong> {points[selected][1]}
        </button>
      )}
    </div>
  );
}
