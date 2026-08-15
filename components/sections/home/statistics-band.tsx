import { Container } from "@/components/layout/container";
import type { HomepageStatistic } from "@/lib/content/homepage";

export function StatisticsBand({ statistics }: { statistics: HomepageStatistic[] }) {
  if (statistics.length === 0) return null;

  return (
    <section id="scale" aria-labelledby="scale-heading" className="scroll-mt-20 bg-brand py-12 text-brand-foreground sm:py-14">
      <Container>
        <div className="flex flex-col gap-3 border-b border-white/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/52">
              Group at a glance
            </p>
            <h2 id="scale-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              A snapshot of our scale
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/62">
            Selected operating figures across the organization.
          </p>
        </div>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((stat) => (
            <div
              className="flex min-w-0 flex-col items-start justify-start gap-3 border-b border-white/20 py-8 sm:min-h-40 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
              key={stat.label}
            >
              <dd className="max-w-full whitespace-nowrap text-[clamp(2.75rem,4vw,4.25rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
                {stat.value}
              </dd>
              <dt className="max-w-[12rem] text-base font-medium leading-6 text-white/72">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
