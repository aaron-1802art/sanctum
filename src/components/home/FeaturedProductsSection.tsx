import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { EmptyState } from "@/components/editorial/EmptyState";
import { MediaFrame } from "@/components/editorial/MediaFrame";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";
import type { CatalogResponse, ProductSummary } from "@/lib/commerce/types";

interface FeaturedProductsSectionProps {
  catalog: CatalogResponse<ProductSummary>;
}

export function FeaturedProductsSection({
  catalog,
}: FeaturedProductsSectionProps) {
  return (
    <Section
      tone="charcoal"
      spacing="default"
      borderTop
      borderBottom
      ariaLabel="Featured Products"
    >
      <Container className="space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-bone/15">
          <div className="space-y-2">
            <span className="label-archival text-muted block">
              03 // SHOPPING & RELEASES
            </span>
            <h2 className="display-heading text-bone text-[clamp(2.25rem,5vw,4.25rem)]">
              Inaugural Catalogue
            </h2>
          </div>
          <span className="label-archival text-bone/75">
            STOREFRONT CURRENCY // {catalog.currency} (₹)
          </span>
        </div>

        {catalog.items.length === 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-4">
              <MediaReveal>
                <MediaFrame
                  photo={EDITORIAL_MEDIA.philosophyBoxyTee}
                  aspectRatio="3/4"
                  caption="Silhouette Direction — Heavy Jersey & Utility"
                  sizes="(max-width: 1024px) 100vw, 32vw"
                />
              </MediaReveal>
            </div>

            <div className="lg:col-span-8 flex flex-col justify-between">
              <EmptyState
                code="DROP 00 // PRE-RELEASE"
                title="First Pieces In Production"
                description="No garments, prices, or variants are published until the inaugural SANCTUM capsule launches on Shopify. Join the private dispatch below for release access in INR."
                statusLabel="AWAITING DROP"
                currencyNote={`INTENDED CURRENCY // ${catalog.currency} (₹)`}
                cta={{ label: "Open Shop Shell", href: "/shop" }}
                secondaryCta={{ label: "Join Dispatch", href: "#dispatch" }}
                className="h-full flex flex-col justify-between bg-canvas/55!"
              />
            </div>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
