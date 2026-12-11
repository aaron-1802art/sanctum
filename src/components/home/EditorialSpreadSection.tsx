import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { TextReveal } from "@/components/motion/TextReveal";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { ScrollParallax } from "@/components/motion/ScrollParallax";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";

export function EditorialSpreadSection() {
  return (
    <section
      aria-label="Full-Width Fashion Editorial"
      className="relative min-h-[76vh] lg:min-h-[86vh] w-full overflow-hidden bg-canvas text-bone flex items-end"
    >
      {/* Full-bleed campaign background photography */}
      <Image
        src={EDITORIAL_MEDIA.editorialWide.src}
        alt={EDITORIAL_MEDIA.editorialWide.alt}
        fill
        sizes="100vw"
        style={{ objectPosition: EDITORIAL_MEDIA.editorialWide.objectPosition }}
        className="object-cover grayscale contrast-[1.12]"
      />

      {/* Restrained vignette for editorial contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/45 to-canvas/20"
      />

      <Container className="relative z-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-6">
            <span className="label-archival text-bone/75 block">
              04 // EDITORIAL CAMPAIGN
            </span>
            <TextReveal>
              <h2 className="display-monumental text-bone text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.86]">
                Heavyweight Cotton.{" "}
                <span className="block text-muted">Concrete Shadow.</span>
              </h2>
            </TextReveal>
            <p className="editorial-serif italic text-xl sm:text-2xl text-bone/90 max-w-xl">
              Monochrome street studies and architectural silhouettes photographed
              between concrete passages and stadium dusk.
            </p>
            <div className="pt-2">
              <Link
                href="/archive"
                className="inline-flex items-center gap-2 border border-bone bg-bone px-6 py-3.5 label-archival text-canvas transition-colors duration-200 hover:bg-transparent hover:text-bone"
              >
                <span>View Editorial Archive</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 hidden sm:block max-w-sm lg:max-w-none lg:ml-auto w-full">
            <ScrollParallax offset={22}>
              <MediaReveal>
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-charcoal shadow-2xl">
                  <Image
                    src={EDITORIAL_MEDIA.editorialShadowWalk.src}
                    alt={EDITORIAL_MEDIA.editorialShadowWalk.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    style={{
                      objectPosition:
                        EDITORIAL_MEDIA.editorialShadowWalk.objectPosition,
                    }}
                    className="object-cover grayscale contrast-[1.08]"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-canvas/85 to-transparent">
                    <span className="editorial-serif italic text-sm text-bone/90">
                      {EDITORIAL_MEDIA.editorialShadowWalk.caption}
                    </span>
                  </div>
                </div>
              </MediaReveal>
            </ScrollParallax>
          </div>
        </div>
      </Container>
    </section>
  );
}

