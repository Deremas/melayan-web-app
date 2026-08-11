"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <h1 className="text-3xl font-semibold">Something went wrong</h1>
        <button className="mt-6 border border-border-strong px-5 py-3" onClick={reset} type="button">
          Try again
        </button>
      </div>
    </main>
  );
}
