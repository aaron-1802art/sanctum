import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageIntro } from "@/components/editorial/PageIntro";
import { MediaFrame } from "@/components/editorial/MediaFrame";
import { EmptyState } from "@/components/editorial/EmptyState";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";
import { getCollections } from "@/lib/commerce/catalog";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "SANCTUM seasonal capsule lookbooks and uniform architecture campaigns.",
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <>
      <PageIntro
        index="02"
        eyebrow="COLLECTIONS"
        title="Lookbooks"
        lead="Architectural uniform studies built from washed black textiles and vintage athletic references."
        metaRight="CAPSULE 00 // CAMPAIGN"
      />

      <Section tone="bone" spacing="default">
        <Container className="space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <MediaReveal>
                <MediaFrame
                  photo={EDITORIAL_MEDIA.collectionColonnade}
                  aspectRatio="4/5"
                  captionTone="bone"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                />
              </MediaReveal>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:pt-8">
              <span className="label-archival text-canvas/60 block">
                DIRECTION // UNIFORM SYSTEM
              </span>
              <h2 className="display-heading text-canvas text-[clamp(2.25rem,4.5vw,3.75rem)]">
                Heavyweight Athletic Form
              </h2>
              <p className="text-sm sm:text-base text-canvas/75 leading-relaxed">
                Each collection pairs heavy-gauge cotton fleece and structured
                outerwear with distressed collegiate graphic memory—finished in
                washed black, charcoal, and bone white.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 hairline-dark-t">
                <div>
                  <span className="label-archival text-canvas/60 block">
                    PRIMARY PALETTE
                  </span>
                  <span className="text-sm text-canvas mt-1 block">
                    Washed Black / Bone
                  </span>
                </div>
                <div>
                  <span className="label-archival text-canvas/60 block">
                    RELEASE CADENCE
                  </span>
                  <span className="text-sm text-canvas mt-1 block">
                    Numbered Capsules
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 hairline-dark-t">
            <MediaReveal>
              <MediaFrame
                photo={EDITORIAL_MEDIA.heroLead}
                aspectRatio="4/5"
                captionTone="bone"
                sizes="(max-width: 768px) 100vw, 48vw"
              />
            </MediaReveal>
            <MediaReveal delay={0.1}>
              <MediaFrame
                photo={EDITORIAL_MEDIA.collectionStreetMono}
                aspectRatio="4/5"
                captionTone="bone"
                sizes="(max-width: 768px) 100vw, 48vw"
              />
            </MediaReveal>
          </div>
        </Container>
      </Section>

      <Section tone="dark" spacing="default">
        <Container>
          {collections.items.length === 0 ? (
            <EmptyState
              code="COLLECTIONS // DROP PENDING"
              title="Live Capsules Awaiting Production"
              description={collections.notice}
              statusLabel="IN PREPARATION"
              currencyNote={`INTENDED CURRENCY // ${collections.currency} (₹)`}
              cta={{ label: "Open Shop Shell", href: "/shop" }}
              secondaryCta={{ label: "View Visual Archive", href: "/archive" }}
            />
          ) : null}
        </Container>
      </Section>
    </>
  );
}
