"use client";

import { RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function PublicSiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="flex min-h-[62vh] items-center border-b border-border bg-surface-muted py-16"><Container><section className="max-w-3xl border-l-2 border-brand bg-surface p-7 sm:p-10"><p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">Page unavailable</p><h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">We could not load this page.</h1><p className="mt-4 max-w-2xl leading-7 text-text-secondary">Please try again. If the problem continues, use the contact page to reach the organization.</p><div className="mt-7 flex flex-col gap-3 sm:flex-row"><Button onClick={reset} size="lg"><RefreshCw aria-hidden />Try again</Button><Link href="/contact" className="inline-flex min-h-11 items-center justify-center border border-border-strong px-5 text-sm font-semibold hover:border-brand">Contact us</Link></div></section></Container></main>;
}
