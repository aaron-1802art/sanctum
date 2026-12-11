"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { EDITORIAL_EASE } from "@/lib/motion/editorial";

export function CampaignHero() {
  const scrollToCapsule = () => {
    const el = document.querySelector("#denim-capsule");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="top"
      className="relative w-full h-[88vh] min-h-[580px] max-h-[960px] overflow-hidden bg-[#111111]"
    >
      <motion.div
        initial={{ scale: 1.04 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/lookbook/hero-laundromat.png"
          alt="SANCTUM The Denim Capsule Campaign"
          fill
          priority
          unoptimized={true}
          sizes="100vw"
          className="object-cover object-[50%_22%]"
        />
      </motion.div>

      {/* Subtle dark vignette for white typography legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/55"
      />

      {/* Centered Editorial Lockup */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
          className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 text-white/90 will-change-[transform,opacity]"
        >
          LIMITED EDITION ONLINE EXCLUSIVE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: EDITORIAL_EASE }}
          className="font-editorial text-[52px] sm:text-[64px] md:text-[72px] font-normal leading-[1.02] tracking-[-0.01em] mb-3 will-change-[transform,opacity]"
        >
          The Denim Capsule
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
          className="text-[12px] font-normal tracking-[0.04em] text-white/90 mb-7 max-w-md will-change-[transform,opacity]"
        >
          240 GSM Oversized Essentials • Stitched Indigo Twill Patch
        </motion.p>

        <motion.button
          type="button"
          onClick={scrollToCapsule}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32, ease: EDITORIAL_EASE }}
          className="rounded-full bg-white text-[#111111] px-7 py-3 text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.14em] transition-opacity duration-200 hover:opacity-85 cursor-pointer will-change-[transform,opacity]"
        >
          SHOP THE CAPSULE
        </motion.button>
      </div>
    </section>
  );
}
