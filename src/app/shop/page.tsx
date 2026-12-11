import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageIntro } from "@/components/editorial/PageIntro";
import { EmptyState } from "@/components/editorial/EmptyState";
import { MediaFrame } from "@/components/editorial/MediaFrame";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";
import { getCatalogProducts } from "@/lib/commerce/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "SANCTUM storefront shell prepared for Shopify Storefront API integration in INR.",
};

export default async function ShopPage() {
  const catalog = await getCatalogProducts();

  return (
    <>
      <PageIntro
        index="01"
        eyebrow="SHOP"
        title="Editions"
        lead="Garment releases and capsule drops, staged for upcoming INR storefront activation."
        metaRight={`CURRENCY // ${catalog.currency} (₹)`}
      />

      <Section spacing="default">
        <Container className="space-y-12">
          {/* Catalog status bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 hairline-b">
            <div className="flex flex-wrap items-center gap-6">
              <span className="label-archival text-bone">
                LISTED PIECES ({catalog.items.length})
              </span>
              <span className="label-archival text-stone">
                STOREFRONT: {catalog.storefrontConnected ? "CONNECTED" : "PHASE 02 PENDING"}
              </span>
            </div>
            <span className="label-archival text-stone">
              PRICING LOCALE // EN-IN ({catalog.currency})
            </span>
          </div>

          {catalog.items.length === 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-4">
                <MediaReveal>
                  <MediaFrame
                    photo={EDITORIAL_MEDIA.heroLead}
                    aspectRatio="3/4"
                    caption="Editorial Tone — Inaugural Release In Production"
                    sizes="(max-width: 1024px) 100vw, 32vw"
                  />
                </MediaReveal>
              </div>
              <div className="lg:col-span-8">
                <EmptyState
                  code="CATALOG 00 // EMPTY STATE"
                  title="Storefront Awaiting Inaugural Drop"
                  description={catalog.notice}
                  statusLabel="UNRELEASED"
                  currencyNote={`STORE CURRENCY // ${catalog.currency} (₹)`}
                  cta={{ label: "Explore Collections", href: "/collections" }}
                  secondaryCta={{ label: "Join Dispatch", href: "#dispatch" }}
                  className="h-full flex flex-col justify-between"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {/* Phase 02 Shopify Storefront Product cards render here */}
            </div>
          )}

          {/* Storefront readiness specification */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-stone/20 hairline-box">
            {[
              {
                label: "Commerce Engine",
                value: "Shopify Storefront Ready",
                note: "Decoupled API contract typed for Phase 02.",
              },
              {
                label: "Settlement Currency",
                value: "INR (₹)",
                note: "Formatted natively via en-IN locale standards.",
              },
              {
                label: "Mobile Catalog Grid",
                value: "2-Column Layout",
                note: "High-density portrait framing without overflow.",
              },
              {
                label: "Inventory Policy",
                value: "Zero Mocked SKUs",
                note: "No fabricated garments, prices, or variants.",
              },
            ].map((spec) => (
              <div
                key={spec.label}
                className="bg-canvas p-5 sm:p-6 space-y-2"
              >
                <span className="label-archival text-stone block">
                  {spec.label}
                </span>
                <p className="font-display text-2xl uppercase tracking-tight text-bone">
                  {spec.value}
                </p>
                <p className="text-xs text-muted leading-relaxed">
                  {spec.note}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
