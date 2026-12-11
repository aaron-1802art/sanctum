import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { TextReveal } from "@/components/motion/TextReveal";

interface PageIntroProps {
  index: string;
  eyebrow: string;
  title: string;
  lead: string;
  metaRight?: string;
}

export function PageIntro({
  index,
  eyebrow,
  title,
  lead,
  metaRight = "PHASE 01 // SANCTUM",
}: PageIntroProps) {
  return (
    <Section spacing="hero" borderBottom>
      <Container className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 hairline-b">
          <span className="label-archival text-stone">
            {index} {"//"} {eyebrow}
          </span>
          <span className="label-archival text-stone">{metaRight}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <TextReveal scrollTriggered={false}>
              <h1 className="display-monumental text-bone text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.86]">
                {title}
              </h1>
            </TextReveal>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <TextReveal scrollTriggered={false} delay={0.08}>
              <p className="editorial-serif italic text-xl md:text-2xl text-muted leading-snug">
                {lead}
              </p>
            </TextReveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
