"use client";
import { useState } from "react";
import { Project } from "@/data/portfolio";
function Queue() {
  const [position, set] = useState(0),
    [ticket, issue] = useState("");
  return (
    <>
      <small>Local portfolio simulation · No live bookings</small>
      <h3>Virtual service counter</h3>
      <div className="ticket" aria-live="polite">
        {position ? (
          <>
            <small>Ticket {ticket}</small>
            <h3>{position === 1 ? "Your turn" : "Position " + position}</h3>
            Estimated wait · {(position - 1) * 4} min
          </>
        ) : (
          "Join to generate a sample ticket."
        )}
      </div>
      <div className="row">
        <button
          className="btn primary"
          disabled={position > 0}
          onClick={() => {
            set(4);
            issue("Q-" + Math.floor(Math.random() * 900 + 100));
          }}
        >
          Join virtual queue
        </button>
        <button
          className="btn"
          disabled={position < 2}
          onClick={() => set(position - 1)}
        >
          Next customer
        </button>
        <button onClick={() => set(0)}>Reset simulation</button>
      </div>
    </>
  );
}
function Permissions() {
  const [role, set] = useState(0),
    [records, update] = useState(["Open", "Open", "Open"]);
  return (
    <>
      <small>Illustrative ACL simulation · Synthetic records</small>
      <h3>Who can change a report?</h3>
      <p>
        These example permissions are illustrative. They have not been verified
        against the original configuration.
      </p>
      <div className="row">
        {["Student", "Staff", "Administrator"].map((label, i) => (
          <button
            key={label}
            className="chip"
            aria-pressed={role === i}
            onClick={() => set(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p>
          {
            [
              "Read your report",
              "Review assigned reports",
              "Resolve any report",
            ][role]
          }
        </p>
        {["Blue notebook (yours)", "Water bottle", "Library card"]
          .slice(0, role + 1)
          .map((item, i) => (
            <div key={item} className="row my-3">
              {item} · {records[i]}
              {role > 0 && (
                <button
                  className="btn"
                  disabled={
                    records[i] === "Resolved" ||
                    (role === 1 && records[i] === "In review")
                  }
                  onClick={() =>
                    update(
                      records.map((s, j) =>
                        j === i ? (role === 1 ? "In review" : "Resolved") : s,
                      ),
                    )
                  }
                >
                  {role === 1 ? "Review" : "Resolve"}
                </button>
              )}
            </div>
          ))}
      </div>
    </>
  );
}
export default function Demos({ project: x }: { project: Project }) {
  const [index, set] = useState(0);
  return (
    <>
      <div className="panel my-6">
        <h3>
          {x.kind === "queue"
            ? "Application architecture"
            : "Conceptual ServiceNow workflow"}
        </h3>
        <div className="map">
          {x.nodes.map(([n], i) => (
            <button
              className="chip"
              key={n}
              aria-pressed={i === index}
              onClick={() => set(i)}
            >
              {n}
            </button>
          ))}
        </div>
        <p aria-live="polite">{x.nodes[index][1]}</p>
      </div>
      <div className="panel">
        {x.kind === "queue" ? <Queue /> : <Permissions />}
      </div>
    </>
  );
}
