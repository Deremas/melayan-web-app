import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center">
      <Section>
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            Melayan Group
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Corporate website foundation
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-text-secondary">
            Phase 0 is in progress. The public visual experience begins in Phase 1.
          </p>
        </Container>
      </Section>
    </main>
  );
}
