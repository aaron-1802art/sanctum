"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useBag } from "@/lib/bag/BagContext";
import {
  ALL_PRODUCTS,
  BOXY_TEE_SIZE_GUIDE,
  DENIM_CAPSULE_PRODUCTS,
  formatInr,
  PRODUCT_SIZES,
  type ProductSize,
  type SanctumProduct,
} from "@/lib/store/products";
import { EDITORIAL_EASE } from "@/lib/motion/editorial";

interface StoreDrawersProps {
  onSelectProduct: (product: SanctumProduct) => void;
}

export function StoreDrawers({ onSelectProduct }: StoreDrawersProps) {
  const { activeDrawer, closeDrawer, addItem, openDrawer } = useBag();
  const [query, setQuery] = useState("");
  const [unit, setUnit] = useState<"CM" | "IN">("CM");
  const [lookSize, setLookSize] = useState<ProductSize>("L");

  const featuredLookTee = DENIM_CAPSULE_PRODUCTS[1];

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.colorway.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      {/* IN THIS LOOK DRAWER */}
      <AnimatePresence mode="wait">
        {activeDrawer === "shop-the-look" && (
          <motion.div
            key="look-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex justify-end bg-black/42 backdrop-blur-xs will-change-opacity"
            onClick={closeDrawer}
          >
            <motion.aside
              key="look-panel"
              initial={{ x: "100%" }}
              animate={{
                x: "0%",
                transition: { duration: 0.38, ease: EDITORIAL_EASE },
              }}
              exit={{
                x: "100%",
                transition: { duration: 0.3, ease: EDITORIAL_EASE },
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] h-full bg-white text-[#111111] p-6 md:p-8 flex flex-col justify-between shadow-2xl overflow-y-auto will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#EBEBEB] mb-6">
                  <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                    IN THIS LOOK
                  </h2>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close In This Look"
                    className="p-1 text-[#555555] hover:text-[#111111] cursor-pointer"
                  >
                    <X size={18} strokeWidth={1.6} />
                  </button>
                </div>

                {/* Lookbook Portrait */}
                <div className="relative aspect-[4/5] w-full bg-[#F5F5F5] overflow-hidden mb-5">
                  <Image
                    src="/images/lookbook/studio-white-front.png"
                    alt={featuredLookTee.title}
                    fill
                    unoptimized={true}
                    sizes="420px"
                    className="object-cover object-top"
                  />
                </div>

                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#777777] mb-1">
                  FEATURED PIECE • {featuredLookTee.fabricWeight}
                </p>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-editorial text-[24px] leading-tight text-[#111111]">
                    {featuredLookTee.title}
                  </h3>
                  <span className="text-[14px] font-medium tabular-nums shrink-0 pt-1">
                    {formatInr(featuredLookTee.priceInr)}
                  </span>
                </div>
                <p className="text-[12px] text-[#555555] leading-relaxed mb-5">
                  {featuredLookTee.description}
                </p>

                {/* Direct Size Selection (S - XXL) */}
                <div className="mb-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111] mb-2.5">
                    Select Size
                  </p>
                  <div className="grid grid-cols-5 gap-2">
                    {PRODUCT_SIZES.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setLookSize(size)}
                        className={`py-2 text-[11px] font-medium uppercase tracking-[0.1em] rounded-full transition-colors cursor-pointer ${
                          lookSize === size
                            ? "bg-[#111111] text-white"
                            : "bg-[#F5F5F5] text-[#111111] hover:bg-[#EAEAEA]"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[#EBEBEB]">
                <button
                  type="button"
                  onClick={() => {
                    addItem(featuredLookTee, lookSize);
                    openDrawer("bag");
                  }}
                  className="w-full rounded-full bg-[#111111] text-white py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  ADD TO BAG ({lookSize}) — {formatInr(featuredLookTee.priceInr)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    onSelectProduct(featuredLookTee);
                  }}
                  className="w-full rounded-full bg-[#F5F5F5] text-[#111111] py-3 text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-[#EAEAEA] transition-colors cursor-pointer"
                >
                  VIEW FULL DETAILS
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP SEARCH BAR DRAWER */}
      <AnimatePresence mode="wait">
        {activeDrawer === "search" && (
          <motion.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 bg-black/42 backdrop-blur-xs flex justify-center items-start will-change-opacity"
            onClick={closeDrawer}
          >
            <motion.div
              key="search-panel"
              initial={{ y: "-100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-white text-[#111111] px-5 md:px-10 py-6 shadow-2xl max-h-[82vh] flex flex-col will-change-transform"
            >
              <div className="max-w-[1160px] w-full mx-auto flex flex-col max-h-[74vh]">
                <div className="flex items-center gap-3 border-b border-[#EBEBEB] pb-3 mb-5">
                  <Search size={17} className="text-[#777777]" />
                  <input
                    autoFocus
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search SANCTUM Drop 01..."
                    className="flex-1 text-[13px] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close Search"
                    className="p-1 text-[#555555] hover:text-[#111111] cursor-pointer"
                  >
                    <X size={18} strokeWidth={1.6} />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 overflow-y-auto">
                  {searchResults.map((product) => {
                    const isCutout =
                      product.studioImage.includes("/images/products/");
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          closeDrawer();
                          onSelectProduct(product);
                        }}
                        className="text-left group cursor-pointer"
                      >
                        <div className="relative aspect-[4/5] bg-[#F5F5F5] mb-2 overflow-hidden">
                          <Image
                            src={product.studioImage}
                            alt={product.title}
                            fill
                            unoptimized={true}
                            sizes="220px"
                            className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:scale3d(1.04,1.04,1)] ${
                              isCutout
                                ? "object-contain p-3"
                                : "object-cover object-top"
                            }`}
                          />
                        </div>
                        <p className="text-[11px] font-medium text-[#111111] line-clamp-1">
                          {product.title}
                        </p>
                        <p className="text-[11px] text-[#666666] tabular-nums">
                          {formatInr(product.priceInr)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACCOUNT DRAWER */}
      <AnimatePresence mode="wait">
        {activeDrawer === "account" && (
          <motion.div
            key="account-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex justify-end bg-black/42 backdrop-blur-xs will-change-opacity"
            onClick={closeDrawer}
          >
            <motion.aside
              key="account-panel"
              initial={{ x: "100%" }}
              animate={{
                x: "0%",
                transition: { duration: 0.38, ease: EDITORIAL_EASE },
              }}
              exit={{
                x: "100%",
                transition: { duration: 0.3, ease: EDITORIAL_EASE },
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[400px] h-full bg-white text-[#111111] p-6 md:p-8 flex flex-col justify-between shadow-2xl will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#EBEBEB] mb-6">
                  <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                    SANCTUM Account
                  </h2>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close Account Drawer"
                    className="p-1 text-[#555555] hover:text-[#111111] cursor-pointer"
                  >
                    <X size={18} strokeWidth={1.6} />
                  </button>
                </div>

                <p className="font-editorial text-[28px] leading-tight mb-3">
                  Drop 01 Archive Access
                </p>
                <p className="text-[13px] text-[#555555] leading-relaxed mb-6">
                  All Drop 01 Denim Capsule orders ship worldwide with complimentary domestic delivery across India.
                </p>

                <div className="bg-[#F5F5F5] p-5 space-y-2 text-[12px] text-[#444444]">
                  <p className="font-semibold text-[#111111] uppercase tracking-[0.1em] text-[10px]">
                    Atelier Specifications
                  </p>
                  <p>• 240 GSM Combed Heavyweight Cotton</p>
                  <p>• Stitched Raw Indigo Denim Twill Patch</p>
                  <p>• Boxy Drop-Shoulder Silhouette (S–XXL)</p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                className="w-full rounded-full bg-[#111111] text-white py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
              >
                CONTINUE SHOPPING
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIZE GUIDE MODAL */}
      <AnimatePresence mode="wait">
        {activeDrawer === "size-guide" && (
          <motion.div
            key="size-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/42 backdrop-blur-sm p-4 will-change-opacity"
            onClick={closeDrawer}
          >
            <motion.div
              key="size-modal"
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.985 }}
              transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[520px] bg-white text-[#111111] p-6 md:p-8 shadow-2xl will-change-[transform,opacity]"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#EBEBEB] mb-5">
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                  240 GSM Boxy Fit Size Guide
                </h2>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close Size Guide"
                  className="p-1 text-[#555555] hover:text-[#111111] cursor-pointer"
                >
                  <X size={18} strokeWidth={1.6} />
                </button>
              </div>

              <div className="flex items-center justify-between mb-4">
                <p className="text-[12px] text-[#666666]">
                  Measurements taken flat across garment.
                </p>
                <div className="flex items-center gap-1 bg-[#F5F5F5] rounded-full p-0.5">
                  {(["CM", "IN"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`px-3 py-1 rounded-full text-[10px] font-medium cursor-pointer ${
                        unit === u
                          ? "bg-[#111111] text-white"
                          : "text-[#666666]"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              <table className="w-full text-[12px] text-left">
                <thead>
                  <tr className="border-b border-[#EBEBEB] text-[#777777]">
                    <th className="py-2.5 font-medium">Size</th>
                    <th className="py-2.5 font-medium">Chest</th>
                    <th className="py-2.5 font-medium">Length</th>
                    <th className="py-2.5 font-medium">Shoulder</th>
                  </tr>
                </thead>
                <tbody>
                  {BOXY_TEE_SIZE_GUIDE.map((row) => (
                    <tr key={row.size} className="border-b border-[#F5F5F5]">
                      <td className="py-2.5 font-medium">{row.size}</td>
                      <td className="py-2.5 tabular-nums">
                        {unit === "CM"
                          ? `${row.chestCm} cm`
                          : `${row.chestIn}"`}
                      </td>
                      <td className="py-2.5 tabular-nums">
                        {unit === "CM"
                          ? `${row.lengthCm} cm`
                          : `${row.lengthIn}"`}
                      </td>
                      <td className="py-2.5 tabular-nums">
                        {unit === "CM"
                          ? `${row.shoulderCm} cm`
                          : `${row.shoulderIn}"`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
