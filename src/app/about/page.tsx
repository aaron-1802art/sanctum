import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageIntro } from "@/components/editorial/PageIntro";
import { MediaFrame } from "@/components/editorial/MediaFrame";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "SANCTUM label thesis: dark luxury meets vintage athletic heritage and brutalist visual identity.",
};

const PRINCIPLES = [
  {
    index: "01",
    heading: "Dark Luxury × Vintage Athletic Heritage",
    body: "We reconcile two opposing histories: the tailored restraint of dark luxury ateliers and the heavy, sun-faded grit of mid-century collegiate sportswear.",
  },
  {
    index: "02",
    heading: "Archival Permanence",
    body: "Nothing in SANCTUM is decorative noise. Every typeface, grain texture, seam proportion, and print study serves an enduring visual grammar.",
  },
  {
    index: "03",
    heading: "Intentional Release Discipline",
    body: "Phase 01 establishes the house identity and digital architecture. Phase 02 activates direct Shopify storefront fulfillment denominated in INR (₹).",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageIntro
        index="04"
        eyebrow="ABOUT"
        title="Manifesto"
        lead="An independent streetwear label built on architectural restraint, heavyweight cloth, and nocturnal clarity."
        metaRight="HOUSE THESIS // SANCTUM"
      />

      <Section tone="bone" spacing="default">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <MediaReveal>
                <MediaFrame
                  photo={EDITORIAL_MEDIA.collectionColonnade}
                  aspectRatio="4/5"
                  captionTone="bone"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </MediaReveal>
            </div>

            <div className="lg:col-span-7 space-y-10 lg:pt-4">
              <div className="space-y-5">
                <span className="label-archival text-canvas/60 block">
                  CREATIVE DIRECTION
                </span>
                <h2 className="display-heading text-canvas text-[clamp(2.25rem,5vw,4.25rem)]">
                  Restraint Is the Loudest Silhouette
                </h2>
                <p className="editorial-serif text-xl sm:text-2xl text-canvas/80 leading-relaxed">
                  SANCTUM operates outside loud neon graphics and disposable
                  drop templates. Our visual language draws from concrete
                  stadiums after dusk, enzyme-washed cotton fleece, and archival
                  editorial print.
                </p>
              </div>

              <div className="divide-y divide-canvas/15 border-y border-canvas/15">
                {PRINCIPLES.map((item) => (
                  <div
                    key={item.index}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                  >
                    <span className="sm:col-span-2 label-archival text-canvas/60">
                      {item.index}
                    </span>
                    <div className="sm:col-span-10 space-y-2">
                      <h3 className="font-display text-2xl uppercase tracking-tight text-canvas">
                        {item.heading}
                      </h3>
                      <p className="text-sm text-canvas/75 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/archive"
                  className="inline-flex items-center gap-2 border border-canvas bg-canvas px-5 py-3 label-archival text-bone transition-colors hover:bg-transparent hover:text-canvas"
                >
                  <span>Inspect Visual Archive</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 hairline-dark-box px-5 py-3 label-archival text-canvas transition-colors hover:border-canvas"
                >
                  <span>View Shop Shell</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
