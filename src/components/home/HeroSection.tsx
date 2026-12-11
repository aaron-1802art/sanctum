import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { TextReveal } from "@/components/motion/TextReveal";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";

export function HeroSection() {
  return (
    <section
      aria-label="SANCTUM Campaign Hero"
      className="relative bg-canvas text-bone pt-16 md:pt-20 overflow-hidden"
    >
      <div className="relative min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)] grid grid-cols-1 lg:grid-cols-12">
        {/* Dominant campaign photograph (~70% of desktop viewport, ~75% of mobile first screen) */}
        <div className="relative lg:col-span-8 min-h-[72svh] md:min-h-[82svh] lg:min-h-full overflow-hidden bg-charcoal">
          <Image
            src={EDITORIAL_MEDIA.heroLead.src}
            alt={EDITORIAL_MEDIA.heroLead.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 68vw"
            style={{ objectPosition: EDITORIAL_MEDIA.heroLead.objectPosition }}
            className="object-cover contrast-[1.04]"
          />

          {/* Subtle bottom-to-top atmospheric scrim for integrated typography contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/30 to-transparent"
          />

          {/* Integrated SANCTUM campaign lockup anchored over lower photography */}
          <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-12">
            <div className="flex items-center justify-between gap-4">
              <span className="label-archival text-bone/80">
                CAMPAIGN 00 // DARK LUXURY × ATHLETIC HERITAGE
              </span>
              <span className="label-archival text-bone/70 hidden sm:inline">
                INAUGURAL STUDY
              </span>
            </div>

            <div className="mt-auto space-y-5 pt-16">
              <TextReveal scrollTriggered={false} delay={0.05}>
                <h1 className="display-monumental text-bone text-[clamp(4rem,13vw,9.75rem)] leading-[0.82] tracking-[-0.03em]">
                  SANCTUM
                </h1>
              </TextReveal>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 max-w-2xl">
                <p className="editorial-serif text-lg sm:text-xl text-bone/90 leading-snug max-w-md">
                  Oversized silhouettes, heavyweight brushed jersey, and
                  brutalist restraint.{" "}
                  <span className="italic text-muted">
                    Independent streetwear built as a permanent uniform.
                  </span>
                </p>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href="/shop"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-bone bg-bone px-6 py-3 label-archival text-canvas transition-colors duration-200 hover:bg-transparent hover:text-bone"
                  >
                    <span>Shop Now</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/collections"
                    className="inline-flex min-h-[46px] items-center border border-bone/45 bg-canvas/55 backdrop-blur-[2px] px-5 py-3 label-archival text-bone transition-colors duration-200 hover:border-bone"
                  >
                    <span>Campaign</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric right editorial column: layered textile detail & season index */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-canvas border-t lg:border-t-0 lg:border-l border-bone/10 p-5 sm:p-8 lg:p-10 gap-8">
          <div className="space-y-4">
            <span className="label-archival text-stone block">
              00 // MATERIAL & SILHOUETTE
            </span>
            <p className="text-sm text-muted leading-relaxed">
              Cut in dropped proportions with washed black pigment finishes and
              distressed collegiate graphics.
            </p>
          </div>

          <MediaReveal scrollTriggered={false} delay={0.18}>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
              <Image
                src={EDITORIAL_MEDIA.heroDetail.src}
                alt={EDITORIAL_MEDIA.heroDetail.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between">
                <span className="editorial-serif italic text-sm text-bone/90">
                  {EDITORIAL_MEDIA.heroDetail.caption}
                </span>
              </div>
            </div>
          </MediaReveal>

          <Container className="px-0! mx-0! max-w-none flex items-center justify-between pt-4 border-t border-bone/10">
            <span className="label-archival text-stone">
              DROP 00 IN PRODUCTION
            </span>
            <Link
              href="/about"
              className="label-archival text-bone underline underline-offset-4 decoration-stone/60 hover:decoration-bone"
            >
              Read Thesis
            </Link>
          </Container>
        </div>
      </div>
    </section>
  );
}
