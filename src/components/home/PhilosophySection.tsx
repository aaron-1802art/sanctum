import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/editorial/MediaFrame";
import { TextReveal } from "@/components/motion/TextReveal";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { EDITORIAL_MEDIA } from "@/lib/editorial/media";

const PHILOSOPHY_PILLARS = [
  {
    number: "I",
    title: "Textile Weight & Drape",
    copy: "Dense 480–550gsm loopback jerseys, brushed twills, and enzyme-washed surfaces built to age with character.",
  },
  {
    number: "II",
    title: "Vintage Athletic Memory",
    copy: "Proportional cues drawn from archival warm-up uniforms, collegiate block lettering, and cracked screenprint patina.",
  },
  {
    number: "III",
    title: "Architectural Restraint",
    copy: "No seasonal noise, neon gimmicks, or disposable hype. Every seam and tonal shift belongs to one continuous universe.",
  },
] as const;

export function PhilosophySection() {
  return (
    <Section tone="bone" spacing="spacious" ariaLabel="Brand Philosophy">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Editorial photo collage */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6 items-end">
            <div className="col-span-2">
              <MediaReveal>
                <MediaFrame
                  photo={EDITORIAL_MEDIA.archiveConcreteFacade}
                  aspectRatio="4/5"
                  captionTone="bone"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </MediaReveal>
            </div>
          </div>

          {/* Philosophy copy & pillars */}
          <div className="lg:col-span-7 space-y-10 lg:pt-4">
            <div className="space-y-5">
              <span className="label-archival text-canvas/60 block">
                05 // BRAND PHILOSOPHY
              </span>
              <TextReveal>
                <h2 className="display-heading text-canvas text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.9]">
                  Crafted Beyond the Drop Cycle
                </h2>
              </TextReveal>
              <p className="editorial-serif text-xl sm:text-2xl text-canvas/80 leading-relaxed max-w-2xl">
                SANCTUM exists where brutalist architecture meets worn athletic
                heritage—creating garments with quiet authority.
              </p>
            </div>

            <div className="divide-y divide-canvas/15 border-y border-canvas/15">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 editorial-serif italic text-xl text-canvas/60">
                    {pillar.number}.
                  </span>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="font-display text-2xl uppercase tracking-tight text-canvas">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-canvas/75 leading-relaxed">
                      {pillar.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border border-canvas bg-canvas px-6 py-3.5 label-archival text-bone transition-colors duration-200 hover:bg-transparent hover:text-canvas"
              >
                <span>Read Full Brand Manifesto</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

