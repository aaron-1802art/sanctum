"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const SESSION_KEY = "sanctum_phase01_intro_seen";

export function IntroCurtain() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const metaRef = useRef<HTMLSpanElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const seen = window.sessionStorage.getItem(SESSION_KEY) === "1";

    if (reduced || seen) {
      setDismissed(true);
      return;
    }

    const fallbackTimer = window.setTimeout(() => {
      setDismissed(true);
    }, 2600);

    return () => window.clearTimeout(fallbackTimer);
  }, []);

  useGSAP(
    () => {
      if (dismissed || !containerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.inOut" },
          onComplete: () => {
            try {
              window.sessionStorage.setItem(SESSION_KEY, "1");
            } catch {
              // Ignore storage quota / privacy mode restrictions
            }
            setDismissed(true);
          },
        });

        tl.fromTo(
          wordmarkRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.36, ease: "power3.out" }
        )
          .fromTo(
            ruleRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.3, ease: "power3.inOut" },
            "-=0.16"
          )
          .fromTo(
            metaRef.current,
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.24, ease: "power2.out" },
            "-=0.14"
          )
          .to(
            [wordmarkRef.current, metaRef.current, ruleRef.current],
            {
              opacity: 0,
              y: -10,
              duration: 0.2,
              ease: "power2.in",
            },
            "+=0.1"
          )
          .to(
            containerRef.current,
            {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.5,
              ease: "power4.inOut",
            },
            "-=0.04"
          );
      });

      return () => mm.revert();
    },
    { dependencies: [dismissed], scope: containerRef }
  );

  if (dismissed) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas px-6 pointer-events-none"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="w-full max-w-md flex flex-col items-center text-center">
        <div className="overflow-hidden">
          <span
            ref={wordmarkRef}
            className="block display-monumental text-bone text-[clamp(3.25rem,11vw,6.5rem)] tracking-[-0.03em]"
          >
            SANCTUM
          </span>
        </div>

        <div
          ref={ruleRef}
          className="mt-4 h-px w-full origin-left bg-stone/40"
        />

        <span
          ref={metaRef}
          className="mt-3 label-archival text-stone"
        >
          PHASE 01 // DARK LUXURY × ATHLETIC ARCHIVE
        </span>
      </div>
    </div>
  );
}
