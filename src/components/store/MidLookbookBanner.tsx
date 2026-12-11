"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useBag } from "@/lib/bag/BagContext";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion/editorial";

export function MidLookbookBanner() {
  const { openDrawer } = useBag();

  return (
    <section
      id="lookbook-edit"
      className="relative w-full h-[78vh] min-h-[520px] max-h-[860px] overflow-hidden bg-[#E5E7E9] scroll-mt-20"
    >
      <motion.div
        initial={{ scale: 1.03 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/lookbook/studio-white-front.png"
          alt="SANCTUM Studio Edit — Indigo Twill & Heavyweight"
          fill
          unoptimized={true}
          sizes="100vw"
          className="object-cover object-[50%_18%]"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/25 to-black/50"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white will-change-[transform,opacity]"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 text-white/90">
          SANCTUM &amp; FRIENDS • STUDIO EDIT
        </p>

        <h2 className="font-editorial text-[46px] sm:text-[56px] md:text-[64px] font-normal leading-[1.04] tracking-[-0.01em] mb-3">
          Indigo Twill &amp; Heavyweight
        </h2>

        <p className="text-[12px] font-normal tracking-[0.04em] text-white/90 mb-7">
          Cut &amp; sewn boxy drop-shoulder silhouette
        </p>

        <button
          type="button"
          onClick={() => openDrawer("shop-the-look")}
          className="rounded-full bg-white text-[#111111] px-7 py-3 text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.14em] transition-opacity duration-200 hover:opacity-85 cursor-pointer"
        >
          EXPLORE THE EDIT
        </button>
      </motion.div>
    </section>
  );
}
