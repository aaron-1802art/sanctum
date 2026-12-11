"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface MediaRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  scrollTriggered?: boolean;
}

export function MediaReveal({
  children,
  className = "",
  delay = 0,
  scrollTriggered = true,
}: MediaRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          containerRef.current,
          {
            clipPath: "inset(8% 0% 0% 0%)",
            opacity: 0.35,
            y: 18,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay,
            ease: "power3.out",
            scrollTrigger: scrollTriggered
              ? {
                  trigger: containerRef.current,
                  start: "top 86%",
                  once: true,
                }
              : undefined,
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [delay, scrollTriggered] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
