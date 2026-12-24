"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main role="alert">
      Couldn’t load this page.{" "}
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
