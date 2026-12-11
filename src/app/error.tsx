"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("SANCTUM runtime error:", error);
  }, [error]);

  return (
    <Section spacing="hero" className="min-h-[75vh] flex items-center">
      <Container>
        <div className="hairline-box p-8 sm:p-12 bg-charcoal/25 space-y-6 max-w-3xl">
          <span className="label-archival text-stone block">
            FAULT // RENDER INTERRUPTED
          </span>
          <h1 className="display-heading text-bone text-[clamp(2.5rem,6vw,4.5rem)]">
            Unexpected State
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            An unexpected error interrupted this view. Retry the route or return
            to the editorial index.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={reset}
              className="border border-bone bg-bone px-5 py-3 label-archival text-canvas transition-colors hover:bg-transparent hover:text-bone"
            >
              Retry Route
            </button>
            <Link
              href="/"
              className="hairline-box px-5 py-3 label-archival text-bone transition-colors hover:border-bone"
            >
              Return Home
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
