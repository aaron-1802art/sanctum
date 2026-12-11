"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import {
  formatInr,
  PRODUCT_SIZES,
  type ProductSize,
  type SanctumProduct,
} from "@/lib/store/products";
import { useBag } from "@/lib/bag/BagContext";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion/editorial";

interface ProductCarouselRowProps {
  id: string;
  title: string;
  products: SanctumProduct[];
  onSelectProduct: (product: SanctumProduct) => void;
}

function isFlatStudioCutout(src: string): boolean {
  return src.includes("/images/products/");
}

export function ProductCarouselRow({
  id,
  title,
  products,
  onSelectProduct,
}: ProductCarouselRowProps) {
  const { addItem, openDrawer } = useBag();
  const [activeIndex, setActiveIndex] = useState(0);

  const handleQuickAdd = (
    e: React.MouseEvent,
    product: SanctumProduct,
    size: ProductSize
  ) => {
    e.stopPropagation();
    addItem(product, size);
    openDrawer("bag");
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % products.length);
  };

  const orderedProducts = [
    ...products.slice(activeIndex),
    ...products.slice(0, activeIndex),
  ];

  const progressPercent = ((activeIndex + 1) / products.length) * 100;

  return (
    <section id={id} className="w-full bg-white py-[72px] scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Centered Uppercase Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="text-center text-[12px] md:text-[13px] font-medium uppercase tracking-[0.12em] text-[#111111] mb-9 will-change-[transform,opacity]"
        >
          {title}
        </motion.h2>

        {/* 4-Column Studio Product Row */}
        <div className="relative">
          <div
            className={`grid grid-cols-2 gap-4 md:gap-6 ${
              products.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            }`}
          >
            {orderedProducts.map((product, idx) => {
              const studioIsCutout = isFlatStudioCutout(product.studioImage);
              const hoverIsCutout = isFlatStudioCutout(product.hoverImage);

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.07,
                    ease: EDITORIAL_EASE,
                  }}
                  onClick={() => onSelectProduct(product)}
                  className="group cursor-pointer flex flex-col will-change-[transform,opacity]"
                >
                  {/* Soft Light-Grey Studio Container — NO borders */}
                  <div className="relative aspect-[4/5] w-full bg-[#F5F5F5] overflow-hidden">
                    <span className="absolute top-3 left-3 z-10 text-[9px] font-bold uppercase tracking-[0.12em] text-[#111111]">
                      {product.badge}
                    </span>

                    {/* Default Studio Image */}
                    <Image
                      src={product.studioImage}
                      alt={product.title}
                      fill
                      unoptimized={true}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className={`transition-[opacity,transform] [transition-duration:450ms,600ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform:scale3d(1,1,1)] group-hover:opacity-0 group-hover:[transform:scale3d(1.04,1.04,1)] [backface-visibility:hidden] will-change-transform ${
                        studioIsCutout
                          ? "object-contain p-5 md:p-7"
                          : "object-cover object-top"
                      }`}
                    />

                    {/* Hover Lookbook / Alternate Image */}
                    <Image
                      src={product.hoverImage}
                      alt={`${product.title} alternate view`}
                      fill
                      unoptimized={true}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className={`opacity-0 transition-[opacity,transform] [transition-duration:450ms,600ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform:scale3d(1,1,1)] group-hover:opacity-100 group-hover:[transform:scale3d(1.04,1.04,1)] [backface-visibility:hidden] will-change-transform ${
                        hoverIsCutout
                          ? "object-contain p-5 md:p-7"
                          : "object-cover object-top"
                      }`}
                    />
                  </div>

                  {/* Centered Metadata + Inline Quick-Add Sizes */}
                  <div className="pt-3.5 pb-1 text-center flex flex-col items-center">
                    <h3 className="text-[12px] font-medium text-[#111111] leading-snug line-clamp-1">
                      {product.title}
                    </h3>
                    <p className="text-[12px] font-normal text-[#555555] mt-1 tabular-nums">
                      {formatInr(product.priceInr)}
                    </p>

                    <div
                      className="flex items-center justify-center gap-3 mt-2 translate-y-1.5 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                      aria-label={`Quick add size for ${product.title}`}
                    >
                      {PRODUCT_SIZES.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={(e) => handleQuickAdd(e, product, size)}
                          className="text-[10px] font-normal tracking-[0.1em] text-[#777777] hover:text-[#111111] hover:underline underline-offset-4 transition-colors cursor-pointer py-0.5"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Subtle Circular Right Arrow Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next items in ${title}`}
            className="hidden lg:flex items-center justify-center w-9 h-9 rounded-full bg-white/95 text-[#111111] shadow-sm hover:bg-white transition-transform hover:scale-105 cursor-pointer absolute -right-4 top-[38%] -translate-y-1/2 z-20"
          >
            <ChevronRight size={16} strokeWidth={1.6} />
          </button>
        </div>

        {/* Clean Thin Centered Progress Indicator */}
        <div className="mt-9 flex justify-center">
          <div className="w-36 h-[1.5px] bg-[#E5E5E5] overflow-hidden">
            <div
              className="h-full bg-[#111111] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
