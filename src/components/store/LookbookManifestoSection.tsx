"use client";

import Image from "next/image";

const CRAFT_BREAKDOWN = [
  {
    code: "01",
    title: "Diagonal Indigo Denim Twill Patch",
    detail:
      "Cut from raw 12oz indigo twill fabric woven with a crisp 3×1 diagonal rib and appliquéd onto every chest.",
  },
  {
    code: "02",
    title: "Brown Saddle-Stitching & Woven Tab",
    detail:
      "Lock-stitched perimeter paired with saddle-amber needlework and a signature tan/orange micro-tab.",
  },
  {
    code: "03",
    title: "240 GSM Boxy Drop-Shoulder Cut",
    detail:
      "Combed single-jersey engineered for wide chest drape, thick ribbed collar tension, and custom woven neck labels.",
  },
] as const;

export function LookbookManifestoSection() {
  return (
    <section
      id="craft"
      aria-label="The Denim and Print Craft"
      className="relative w-full bg-pure-black text-pure-white border-t border-hairline-dark overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 denim-twill-overlay"
      />

      <div className="relative z-10 mx-auto max-w-[1680px] border-x border-hairline-dark">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-5 sm:px-8 lg:px-12 py-12 border-b border-hairline-dark">
          <div className="space-y-3">
            <span className="mono-spec text-indigo-washed block">
              02 {"//"} TACTILE MACRO STUDIES
            </span>
            <h2 className="font-ultra text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.9] uppercase text-pure-white">
              THE DENIM &amp; PRINT CRAFT
            </h2>
          </div>
          <p className="mono-spec text-pure-white/70 max-w-md">
            DIAGONAL INDIGO TWILL · SADDLE-AMBER STITCH · 240 GSM DROP-SHOULDER
            COLLAR
          </p>
        </div>

        {/* 3 Distinct Macro Craft Plates (Zero Duplicate Full Photos) */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-hairline-dark">
          {[
            {
              src: "/images/craft/craft-denim-patch-macro.png",
              alt: "Macro detail of diagonal blue indigo denim twill oval patch with saddle stitching and orange woven tab",
              plate: "MACRO 01 // INDIGO TWILL & TAB",
            },
            {
              src: "/images/craft/craft-collar-drape-macro.png",
              alt: "Macro detail of 240 GSM white combed cotton drop-shoulder collar and chest denim patch",
              plate: "MACRO 02 // 240 GSM COLLAR & DRAPE",
            },
            {
              src: "/images/craft/craft-crimson-stitch-macro.png",
              alt: "Macro detail of crimson 240 GSM jersey texture, indigo denim appliqué, and sleeve stitching",
              plate: "MACRO 03 // CRIMSON WEAVE & STITCH",
            },
          ].map((frame) => (
            <figure
              key={frame.plate}
              className="group relative aspect-[3/4] w-full overflow-hidden border-b md:border-b-0 md:border-r last:border-r-0 border-hairline-dark"
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pure-black/90 to-transparent p-4 flex items-center justify-between">
                <span className="mono-spec text-pure-white/95">
                  {frame.plate}
                </span>
                <span className="mono-spec text-tan-leather">MACRO</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Tactile Macro Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-hairline-dark">
          {CRAFT_BREAKDOWN.map((item) => (
            <div key={item.code} className="p-6 sm:p-8 lg:p-10 space-y-4">
              <div className="flex items-center justify-between pb-3 saddle-stitch-divider">
                <span className="mono-spec text-tan-leather">
                  CRAFT {item.code}
                </span>
                <span className="mono-spec text-pure-white/45">
                  SANCTUM ATELIER
                </span>
              </div>
              <h3 className="cta-label font-semibold text-pure-white">
                {item.title}
              </h3>
              <p className="text-xs text-pure-white/70 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
