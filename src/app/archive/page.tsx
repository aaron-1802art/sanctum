import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageIntro } from "@/components/editorial/PageIntro";
import { MediaFrame } from "@/components/editorial/MediaFrame";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "SANCTUM visual editorial archive, street studies, concrete environments, and garment texture references.",
};

export default function ArchivePage() {
  return (
    <>
      <PageIntro
        index="03"
        eyebrow="ARCHIVE"
        title="Visual Index"
        lead="Editorial street studies, brutalist concrete environments, and heavyweight cloth details."
        metaRight="MOOD & EDITORIAL STUDIES"
      />

      <Section tone="dark" spacing="default" borderBottom>
        <Container className="space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-8">
              <MediaReveal>
                <MediaFrame
                  photo={EDITORIAL_MEDIA.editorialWide}
                  aspectRatio="16/10"
                  sizes="(max-width: 768px) 100vw, 65vw"
                />
              </MediaReveal>
            </div>
            <div className="md:col-span-4">
              <MediaReveal delay={0.08}>
                <MediaFrame
                  photo={EDITORIAL_MEDIA.editorialShadowWalk}
                  aspectRatio="3/4"
                  sizes="(max-width: 768px) 100vw, 32vw"
                />
              </MediaReveal>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
            <MediaReveal>
              <MediaFrame
                photo={EDITORIAL_MEDIA.heroDetail}
                aspectRatio="4/5"
                sizes="(max-width: 768px) 100vw, 32vw"
              />
            </MediaReveal>
            <MediaReveal delay={0.08}>
              <MediaFrame
                photo={EDITORIAL_MEDIA.philosophyTwill}
                aspectRatio="4/5"
                sizes="(max-width: 768px) 100vw, 32vw"
              />
            </MediaReveal>
            <MediaReveal delay={0.14}>
              <MediaFrame
                photo={EDITORIAL_MEDIA.archiveConcreteGeometry}
                aspectRatio="4/5"
                sizes="(max-width: 768px) 100vw, 32vw"
              />
            </MediaReveal>
          </div>
        </Container>
      </Section>

      <Section tone="bone" spacing="default">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <MediaReveal>
              <MediaFrame
                photo={EDITORIAL_MEDIA.statementPortrait}
                aspectRatio="4/5"
                captionTone="bone"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
            </MediaReveal>
          </div>
          <div className="lg:col-span-6 space-y-6">
            <span className="label-archival text-canvas/60 block">
              VISUAL RESEARCH NOTE
            </span>
            <h2 className="display-heading text-canvas text-[clamp(2.25rem,5vw,4rem)]">
              Atmosphere Before Ornament
            </h2>
            <p className="editorial-serif text-xl sm:text-2xl text-canvas/80 leading-relaxed">
              Temporary editorial photography shown in Phase 01 establishes the
              tonal and spatial discipline of SANCTUM—combining raw concrete,
              monochrome street framing, and tactile black textiles prior to our
              first official shoot.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
