import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/editorial/MediaFrame";
import { TextReveal } from "@/components/motion/TextReveal";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { ScrollParallax } from "@/components/motion/ScrollParallax";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";

export function StatementSection() {
  return (
    <Section tone="bone" spacing="spacious" ariaLabel="SANCTUM Brand Statement">
      <Container className="space-y-14 md:space-y-20">
        {/* Magazine spread header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-5">
            <span className="label-archival text-canvas/60 block">
              01 // EDITORIAL STATEMENT
            </span>
            <TextReveal>
              <h2 className="display-monumental text-canvas text-[clamp(2.85rem,7.2vw,6.5rem)] leading-[0.86]">
                Not a seasonal trend.{" "}
                <span className="block text-charcoal/70">
                  A permanent uniform.
                </span>
              </h2>
            </TextReveal>
          </div>

          <div className="lg:col-span-4 lg:pb-2 space-y-4">
            <p className="editorial-serif italic text-xl sm:text-2xl text-canvas/85 leading-snug">
              Vintage collegiate athletic grit refined through nocturnal luxury
              discipline.
            </p>
            <p className="text-sm text-canvas/70 leading-relaxed">
              Every silhouette balances heavy-gauge fleece, distressed
              plastisol memory, and architectural shoulder volume—stripped of
              ornamentation.
            </p>
          </div>
        </div>

        {/* Asymmetric fashion photography collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-7">
            <MediaReveal>
              <MediaFrame
                photo={EDITORIAL_MEDIA.statementPortrait}
                aspectRatio="4/5"
                captionTone="bone"
                sizes="(max-width: 768px) 100vw, 56vw"
              />
            </MediaReveal>
          </div>

          <div className="md:col-span-5 space-y-8">
            <ScrollParallax offset={18}>
              <MediaReveal delay={0.1}>
                <MediaFrame
                  photo={EDITORIAL_MEDIA.philosophyTwill}
                  aspectRatio="1/1"
                  captionTone="bone"
                  sizes="(max-width: 768px) 100vw, 38vw"
                />
              </MediaReveal>
            </ScrollParallax>

            <blockquote className="pt-4 hairline-dark-t space-y-3">
              <p className="editorial-serif text-2xl sm:text-[1.65rem] text-canvas leading-snug">
                “Clothing conceived in shadow, finished with the tactile weight
                of archival field garments.”
              </p>
              <footer className="label-archival text-canvas/60">
                SANCTUM CREATIVE DIRECTION
              </footer>
            </blockquote>
          </div>
        </div>
      </Container>
    </Section>
  );
}
