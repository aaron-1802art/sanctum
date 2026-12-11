"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollParallaxProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ScrollParallax({
  children,
  offset = 28,
  className = "",
}: ScrollParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            containerRef.current,
            { y: -offset },
            {
              y: offset,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [offset] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
