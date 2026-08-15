import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[62vh] place-items-center border-b border-border bg-surface-muted px-5 py-16 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">This page is not available.</h1>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-text-secondary">The address may be incorrect, or the content may not be published.</p>
        <Link className="mt-7 inline-flex min-h-11 items-center bg-brand px-5 font-semibold text-white" href="/businesses">
          Explore published businesses
        </Link>
      </div>
    </main>
  );
}
