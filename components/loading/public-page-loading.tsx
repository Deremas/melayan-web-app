import { Container } from "@/components/layout/container";

function BrandLockup() {
  return (
    <div className="inline-flex items-center gap-3" aria-hidden="true">
      <span className="grid size-10 grid-cols-2 gap-0.5 border border-brand/35 p-1">
        <span className="bg-water" /><span className="bg-agro" /><span className="bg-industry" /><span className="bg-brand" />
      </span>
      <span className="flex flex-col leading-none text-left">
        <span className="text-base font-semibold tracking-[0.16em]">MELAYAN</span>
        <span className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-text-muted">Multiple businesses. One vision.</span>
      </span>
    </div>
  );
}

export function InitialBrandLoading() {
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-5" role="status" aria-label="Loading Melayan website">
      <div className="w-full max-w-xs text-center">
        <BrandLockup />
        <div className="mx-auto mt-7 h-px w-28 overflow-hidden bg-border"><span className="block h-full w-1/2 animate-pulse bg-brand motion-reduce:animate-none" /></div>
        <span className="sr-only">Loading website</span>
      </div>
    </main>
  );
}

export function InteriorPageLoading({
  title = "Loading content",
  eyebrow = "Melayan",
}: {
  title?: string;
  eyebrow?: string;
}) {
  return (
    <main className="flex-1" role="status" aria-label="Loading page">
      <section className="border-b border-border bg-brand text-white">
        <Container><div className="grid xl:min-h-[34rem] xl:grid-cols-2">
          <div className="py-10 xl:pr-12 xl:py-14">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-white/55">{eyebrow}</p>
            <h1 className="mt-14 max-w-2xl text-5xl font-semibold leading-[0.94] tracking-[-0.055em] text-balance sm:text-7xl">{title}</h1>
            <div className="mt-8 space-y-3"><Skeleton className="h-4 w-full max-w-lg bg-white/12" /><Skeleton className="h-4 w-3/4 max-w-md bg-white/12" /></div>
          </div>
          <Skeleton className="min-h-72 border-t border-white/15 bg-white/10 sm:min-h-96 xl:min-h-full xl:border-l xl:border-t-0" />
        </div></Container>
      </section>
      <Container className="py-14 sm:py-20"><div className="grid gap-10 lg:grid-cols-3"><Skeleton className="h-40 bg-surface-muted lg:col-span-2" /><Skeleton className="h-40 bg-surface-muted" /></div></Container>
      <span className="sr-only">Loading {title}</span>
    </main>
  );
}

export function LeadPageLoading({ title }: { title: string }) {
  return (
    <main className="flex-1" role="status" aria-label={`Loading ${title}`}>
      <section className="border-b border-border bg-brand text-white"><Container className="py-10 sm:py-14">
        <Skeleton className="h-3 w-28 bg-white/20" />
        <div className="mt-12 grid gap-7 lg:grid-cols-12 lg:items-end"><h1 className="text-5xl font-semibold tracking-[-0.05em] sm:text-7xl lg:col-span-8">{title}</h1><div className="space-y-3 lg:col-span-4"><Skeleton className="h-4 w-full bg-white/15" /><Skeleton className="h-4 w-4/5 bg-white/15" /></div></div>
      </Container></section>
      <section className="bg-surface py-14 sm:py-20"><Container><div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="border border-border p-6 sm:p-8"><Skeleton className="h-8 w-52 bg-surface-muted" /><div className="mt-9 grid gap-6 sm:grid-cols-2">{Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="h-16 bg-surface-muted" />)}</div></div>
        <Skeleton className="h-72 bg-surface-muted" />
      </div></Container></section>
      <span className="sr-only">Loading form</span>
    </main>
  );
}

function Skeleton({ className }: { className: string }) {
  return <div aria-hidden="true" className={`animate-pulse motion-reduce:animate-none ${className}`} />;
}
