"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Plus, X } from "lucide-react";
import {
  BOXY_TEE_SIZE_GUIDE,
  formatInr,
  PRODUCT_SIZES,
  type ProductSize,
  type SanctumProduct,
} from "@/lib/store/products";
import { useBag } from "@/lib/bag/BagContext";
import { EDITORIAL_EASE } from "@/lib/motion/editorial";

interface ProductDetailModalProps {
  product: SanctumProduct | null;
  onClose: () => void;
}

type AccordionKey = "size-guide" | "fabric-care" | "shipping";

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const { addItem, openDrawer } = useBag();
  const [selectedSize, setSelectedSize] = useState<ProductSize>("L");
  const [unit, setUnit] = useState<"CM" | "IN">("CM");
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });
  const [openSection, setOpenSection] = useState<AccordionKey | null>(
    "size-guide"
  );

  const handleAddToBag = () => {
    if (!product) return;
    addItem(product, selectedSize);
    onClose();
    openDrawer("bag");
  };

  const handleZoomMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
    );
    const y = Math.max(
      0,
      Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)
    );
    setZoomOrigin({ x, y });
  };

  const toggleSection = (key: AccordionKey) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  return (
    <AnimatePresence mode="wait">
      {product && (
        <motion.div
          key={`modal-backdrop-${product.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/42 backdrop-blur-sm p-0 md:p-6 will-change-opacity"
          onClick={onClose}
        >
          <motion.div
            key={`modal-panel-${product.id}`}
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.985 }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1080px] h-full md:h-[88vh] bg-white text-[#111111] flex flex-col md:flex-row overflow-y-auto md:overflow-hidden shadow-2xl will-change-[transform,opacity]"
          >
            {/* Mobile Sticky Top Bar */}
            <div className="md:hidden sticky top-0 z-20 bg-white/95 backdrop-blur-md px-5 py-3.5 border-b border-[#EBEBEB] flex items-center justify-between shrink-0">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#777777] truncate pr-4">
                {product.title}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product detail"
                className="w-8 h-8 rounded-full bg-[#F5F5F5] text-[#111111] flex items-center justify-center shrink-0"
              >
                <X size={16} strokeWidth={1.6} />
              </button>
            </div>

            {/* Desktop Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product detail"
              className="hidden md:flex absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 text-[#111111] items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-sm"
            >
              <X size={18} strokeWidth={1.6} />
            </button>

            {/* Left: Horizontal Swipe Gallery on Mobile, Vertical Scroll on Desktop */}
            <div className="w-full md:w-[54%] md:h-full md:overflow-y-auto bg-[#F5F5F5] shrink-0">
              <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar md:block md:p-6 md:space-y-4">
                {product.galleryImages.map((img, idx) => {
                  const isCutout = img.src.includes("/images/products/");
                  const isZoomed = zoomedSrc === img.src;

                  return (
                    <div
                      key={img.src}
                      onClick={() => setZoomedSrc(isZoomed ? null : img.src)}
                      onMouseMove={isZoomed ? handleZoomMove : undefined}
                      onMouseLeave={() => {
                        if (isZoomed) setZoomedSrc(null);
                      }}
                      title={
                        isZoomed
                          ? "Click to reset zoom"
                          : "Click to inspect full-res detail"
                      }
                      className={`group relative w-full shrink-0 snap-center aspect-[4/5] bg-[#F5F5F5] overflow-hidden ${
                        isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                      }`}
                    >
                      <Image
                        src={img.src}
                        alt={`${product.title} — ${img.label}`}
                        fill
                        unoptimized={true}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        style={
                          isZoomed
                            ? {
                                transform: "scale3d(2, 2, 1)",
                                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                                backfaceVisibility: "hidden",
                              }
                            : undefined
                        }
                        className={`transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] [backface-visibility:hidden] will-change-transform ${
                          !isZoomed
                            ? "group-hover:[transform:scale3d(1.04,1.04,1)]"
                            : ""
                        } ${
                          isCutout
                            ? "object-contain p-6 md:p-10"
                            : "object-cover object-top"
                        }`}
                      />
                      <span className="pointer-events-none absolute bottom-3 left-3 md:hidden z-10 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#111111] shadow-xs tabular-nums">
                        0{idx + 1} / 0{product.galleryImages.length}
                      </span>
                      <span className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-white/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#111111] shadow-xs">
                        {isZoomed
                          ? "2× Zoom • Click to Reset"
                          : "Click for 2× Zoom"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Product Info, Size Pills, Accordions */}
            <div className="w-full md:w-[46%] md:h-full md:overflow-y-auto p-5 md:p-10 flex flex-col justify-between bg-white">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#777777] mb-2">
                  DROP 01 • {product.colorway}
                </p>

                <h2 className="font-editorial text-[26px] md:text-[34px] leading-[1.12] text-[#111111] mb-2">
                  {product.title}
                </h2>

                <p className="text-[15px] font-medium text-[#111111] tabular-nums mb-5">
                  {formatInr(product.priceInr)}
                </p>

                <p className="text-[13px] leading-relaxed text-[#555555] mb-6">
                  {product.description}
                </p>

                {/* Size Selection */}
                <div className="mb-7">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111]">
                      Select Size
                    </span>
                    <span className="text-[11px] text-[#777777]">
                      {product.fit}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {PRODUCT_SIZES.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`py-2.5 text-[11px] font-medium uppercase tracking-[0.1em] rounded-full transition-colors cursor-pointer ${
                            active
                              ? "bg-[#111111] text-white"
                              : "bg-[#F5F5F5] text-[#111111] hover:bg-[#EAEAEA]"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Add to Bag CTA */}
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="w-full rounded-full bg-[#111111] text-white py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity cursor-pointer mb-6"
                >
                  ADD TO BAG — {formatInr(product.priceInr)}
                </button>

                {/* Expandable Accordion 1: Size Guide */}
                <div className="border-t border-[#EBEBEB]">
                  <button
                    type="button"
                    onClick={() => toggleSection("size-guide")}
                    className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111]">
                      Size Guide (Boxy Fit)
                    </span>
                    <motion.span
                      animate={{ rotate: openSection === "size-guide" ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="text-[#111111]"
                    >
                      <Plus size={15} strokeWidth={1.6} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {openSection === "size-guide" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[11px] text-[#777777]">
                              Flat garment measurements
                            </span>
                            <div className="flex items-center gap-1 bg-[#F5F5F5] rounded-full p-0.5">
                              {(["CM", "IN"] as const).map((u) => (
                                <button
                                  key={u}
                                  type="button"
                                  onClick={() => setUnit(u)}
                                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium cursor-pointer transition-colors ${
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

                          <table className="w-full text-[11px] text-left">
                            <thead>
                              <tr className="border-b border-[#EBEBEB] text-[#777777]">
                                <th className="py-2 font-medium">Size</th>
                                <th className="py-2 font-medium">Chest</th>
                                <th className="py-2 font-medium">Length</th>
                                <th className="py-2 font-medium">Shoulder</th>
                              </tr>
                            </thead>
                            <tbody>
                              {BOXY_TEE_SIZE_GUIDE.map((row) => {
                                const isSelected = row.size === selectedSize;
                                return (
                                  <tr
                                    key={row.size}
                                    onClick={() => setSelectedSize(row.size)}
                                    className={`border-b border-[#F5F5F5] cursor-pointer transition-colors ${
                                      isSelected
                                        ? "bg-[#F5F5F5] font-semibold text-[#111111]"
                                        : "text-[#555555] hover:bg-[#FAFAFA]"
                                    }`}
                                  >
                                    <td className="py-2">{row.size}</td>
                                    <td className="py-2 tabular-nums">
                                      {unit === "CM"
                                        ? `${row.chestCm} cm`
                                        : `${row.chestIn}"`}
                                    </td>
                                    <td className="py-2 tabular-nums">
                                      {unit === "CM"
                                        ? `${row.lengthCm} cm`
                                        : `${row.lengthIn}"`}
                                    </td>
                                    <td className="py-2 tabular-nums">
                                      {unit === "CM"
                                        ? `${row.shoulderCm} cm`
                                        : `${row.shoulderIn}"`}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Expandable Accordion 2: Fabric & 240 GSM Care Notes */}
                <div className="border-t border-[#EBEBEB]">
                  <button
                    type="button"
                    onClick={() => toggleSection("fabric-care")}
                    className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111]">
                      Fabric &amp; 240 GSM Care Notes
                    </span>
                    <motion.span
                      animate={{ rotate: openSection === "fabric-care" ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="text-[#111111]"
                    >
                      <Plus size={15} strokeWidth={1.6} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {openSection === "fabric-care" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <ul className="pb-5 space-y-1.5 text-[12px] text-[#555555]">
                          {product.careSpecs.map((spec) => (
                            <li key={spec}>• {spec}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Expandable Accordion 3: Shipping & Returns */}
                <div className="border-t border-b border-[#EBEBEB]">
                  <button
                    type="button"
                    onClick={() => toggleSection("shipping")}
                    className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111]">
                      Shipping &amp; Returns
                    </span>
                    <motion.span
                      animate={{ rotate: openSection === "shipping" ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="text-[#111111]"
                    >
                      <Plus size={15} strokeWidth={1.6} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {openSection === "shipping" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-[12px] leading-relaxed text-[#555555]">
                          Complimentary express shipping across India (2–4 business days). Worldwide express dispatch available. Unworn pieces with original tags may be exchanged or returned within 14 days.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
