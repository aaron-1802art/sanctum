"use client";

import React, { useState } from "react";
import {
  DENIM_CAPSULE_PRODUCTS,
  STUDIO_EDIT_PRODUCTS,
  type SanctumProduct,
} from "@/lib/store/products";
import { TopTicker } from "@/components/store/TopTicker";
import { StickyHeader } from "@/components/store/StickyHeader";
import { CampaignHero } from "@/components/store/CampaignHero";
import { ProductCarouselRow } from "@/components/store/ProductCarouselRow";
import { MidLookbookBanner } from "@/components/store/MidLookbookBanner";
import { BottomCampaignBanner } from "@/components/store/BottomCampaignBanner";
import { StoreFooter } from "@/components/store/StoreFooter";
import { ProductDetailModal } from "@/components/store/ProductDetailModal";
import { BagDrawer } from "@/components/drawers/BagDrawer";
import { StoreDrawers } from "@/components/drawers/StoreDrawers";
import { CheckoutModal } from "@/components/drawers/CheckoutModal";

export function SanctumFlagship() {
  const [selectedProduct, setSelectedProduct] = useState<SanctumProduct | null>(
    null
  );
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Top Announcement Bar */}
      <TopTicker />

      {/* Transparent-to-Sticky Header */}
      <StickyHeader />

      {/* Main Editorial & E-Commerce Flow */}
      <main>
        {/* Section 1: Full-Bleed Editorial Campaign Hero */}
        <CampaignHero />

        {/* Section 2: Shop The Denim Capsule (4-Column Studio Row) */}
        <ProductCarouselRow
          id="denim-capsule"
          title="SHOP THE DENIM CAPSULE"
          products={DENIM_CAPSULE_PRODUCTS}
          onSelectProduct={setSelectedProduct}
        />

        {/* Section 3: Mid-Page Full-Bleed Lookbook Banner */}
        <MidLookbookBanner />

        {/* Section 4: Shop The Edit (Second 4-Column Studio Row) */}
        <ProductCarouselRow
          id="studio-edit"
          title="SHOP THE EDIT"
          products={STUDIO_EDIT_PRODUCTS}
          onSelectProduct={setSelectedProduct}
        />

        {/* Section 5: Bottom Full-Bleed Editorial Banner */}
        <BottomCampaignBanner />
      </main>

      {/* Minimal White Footer */}
      <StoreFooter />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <BagDrawer onProceedToCheckout={() => setCheckoutOpen(true)} />

      <StoreDrawers onSelectProduct={setSelectedProduct} />

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
