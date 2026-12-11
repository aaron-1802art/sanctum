"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion/editorial";

export function BottomCampaignBanner() {
  return (
    <section className="relative w-full h-[65vh] min-h-[440px] max-h-[760px] overflow-hidden bg-[#2A2622]">
      <motion.div
        initial={{ scale: 1.03 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/lookbook/plaster-red.png"
          alt="SANCTUM Studio Vol. 1"
          fill
          unoptimized={true}
          sizes="100vw"
          className="object-cover object-[50%_20%]"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/25 to-black/55"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white will-change-[transform,opacity]"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 text-white/90">
          DROP 01 ARCHIVE
        </p>

        <h2 className="font-editorial italic text-[46px] sm:text-[58px] md:text-[66px] font-normal leading-[1.04]">
          Sanctum Studio Vol. 1.
        </h2>
      </motion.div>
    </section>
  );
}
