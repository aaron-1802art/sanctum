interface WordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES: Record<NonNullable<WordmarkProps["size"]>, string> = {
  sm: "text-xl md:text-2xl tracking-[0.04em]",
  md: "text-2xl md:text-3xl tracking-[0.03em]",
  lg: "text-4xl md:text-5xl tracking-[0.02em]",
};

/**
 * Typography-only SANCTUM wordmark.
 * Intentionally excludes any graphic logo emblem in Phase 01.
 */
export function Wordmark({ className = "", size = "sm" }: WordmarkProps) {
  return (
    <span
      className={`font-display font-extrabold uppercase leading-none text-bone select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      SANCTUM
    </span>
  );
}
