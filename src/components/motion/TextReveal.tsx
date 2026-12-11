"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  scrollTriggered?: boolean;
}

export function TextReveal({
  children,
  className = "",
  delay = 0,
  scrollTriggered = true,
}: TextRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrapperRef.current || !contentRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          contentRef.current,
          { yPercent: 28, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            delay,
            ease: "power3.out",
            scrollTrigger: scrollTriggered
              ? {
                  trigger: wrapperRef.current,
                  start: "top 88%",
                  once: true,
                }
              : undefined,
          }
        );
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [delay, scrollTriggered] }
  );

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
