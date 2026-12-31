"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="wrap py-24">
      <h1>This page did not load</h1>
      <p className="mt-5 text-lg">The problem is on our side. Wait a moment, then try again.</p>
      <button type="button" className="btn btn-main mt-8" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
