import type { ReactNode } from "react";

type SectionSpacing = "none" | "compact" | "default" | "spacious" | "hero";
type SectionTone = "dark" | "charcoal" | "bone";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  spacing?: SectionSpacing;
  tone?: SectionTone;
  borderTop?: boolean;
  borderBottom?: boolean;
  ariaLabel?: string;
}

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: "",
  hero: "pt-20 md:pt-24",
  compact: "py-14 md:py-20",
  default: "py-20 md:py-28 lg:py-36",
  spacious: "py-24 md:py-32 lg:py-44",
};

const TONE_CLASSES: Record<SectionTone, string> = {
  dark: "bg-canvas text-bone",
  charcoal: "bg-charcoal text-bone",
  bone: "bg-bone text-canvas",
};

export function Section({
  children,
  id,
  className = "",
  spacing = "default",
  tone = "dark",
  borderTop = false,
  borderBottom = false,
  ariaLabel,
}: SectionProps) {
  const isBone = tone === "bone";
  const topBorderClass = borderTop
    ? isBone
      ? "hairline-dark-t"
      : "hairline-t"
    : "";
  const bottomBorderClass = borderBottom
    ? isBone
      ? "hairline-dark-b"
      : "hairline-b"
    : "";

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={[
        TONE_CLASSES[tone],
        SPACING_CLASSES[spacing],
        topBorderClass,
        bottomBorderClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </section>
  );
}
