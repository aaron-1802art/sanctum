import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export default function NotFound() {
  return (
    <Section spacing="hero" className="min-h-[75vh] flex items-center">
      <Container>
        <div className="hairline-box p-8 sm:p-14 bg-charcoal/20 space-y-6 max-w-3xl">
          <div className="flex items-center justify-between hairline-b pb-4">
            <span className="label-archival text-stone">INDEX // 404</span>
            <span className="label-archival text-stone">PLATE NOT FOUND</span>
          </div>
          <h1 className="display-monumental text-bone text-[clamp(3.25rem,9vw,6.5rem)]">
            404 — Void
          </h1>
          <p className="editorial-serif italic text-xl text-muted max-w-xl">
            The requested archive coordinate does not exist within the current
            index.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center border border-bone bg-bone px-5 py-3 label-archival text-canvas transition-colors hover:bg-transparent hover:text-bone"
            >
              Return to SANCTUM
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
