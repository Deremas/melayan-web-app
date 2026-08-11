import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <Link className="mt-6 inline-block underline underline-offset-4" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
