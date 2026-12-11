import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/editorial/MediaFrame";
import { TextReveal } from "@/components/motion/TextReveal";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { ScrollParallax } from "@/components/motion/ScrollParallax";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";

export function CollectionCampaignSection() {
  return (
    <Section tone="dark" spacing="spacious" ariaLabel="Collection Campaign">
      <Container className="space-y-12 md:space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="label-archival text-stone block">
              02 // COLLECTION CAMPAIGN
            </span>
            <TextReveal>
              <h2 className="display-heading text-bone text-[clamp(2.5rem,6vw,5.25rem)]">
                Uniform Study 00
              </h2>
            </TextReveal>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 border border-bone/35 px-5 py-3 label-archival text-bone transition-colors duration-200 hover:border-bone hover:bg-bone hover:text-canvas self-start md:self-auto"
          >
            <span>Explore Collections</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Magazine campaign composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Primary campaign portrait with layered typography */}
          <div className="lg:col-span-7">
            <MediaReveal>
              <div className="group relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden bg-charcoal">
                <Image
                  src={EDITORIAL_MEDIA.collectionColonnade.src}
                  alt={EDITORIAL_MEDIA.collectionColonnade.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  style={{
                    objectPosition:
                      EDITORIAL_MEDIA.collectionColonnade.objectPosition,
                  }}
                  className="object-cover grayscale contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/85 via-canvas/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="label-archival text-bone/75 block mb-2">
                      CAPSULE FRAMEWORK
                    </span>
                    <p className="display-heading text-bone text-3xl sm:text-5xl">
                      Concrete & Outerwear
                    </p>
                  </div>
                  <span className="editorial-serif italic text-base text-bone/85">
                    {EDITORIAL_MEDIA.collectionColonnade.caption}
                  </span>
                </div>
              </div>
            </MediaReveal>
          </div>

          {/* Secondary street editorial look & copy */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:pt-14">
            <ScrollParallax offset={20}>
              <MediaReveal delay={0.1}>
                <MediaFrame
                  photo={EDITORIAL_MEDIA.collectionStreetMono}
                  aspectRatio="3/4"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </MediaReveal>
            </ScrollParallax>

            <div className="space-y-4 pt-2 border-t border-bone/15">
              <p className="editorial-serif italic text-xl text-bone/90 leading-snug">
                Structured coats, enzyme-washed fleece, and monochrome street
                proportions.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                Our inaugural collection establishes the house vocabulary—oversized
                outerwear layered over vintage athletic knitwear in washed black
                and bone tones.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

