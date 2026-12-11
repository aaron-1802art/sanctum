import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface EmptyStateProps {
  code: string;
  title: string;
  description: string;
  statusLabel?: string;
  currencyNote?: string;
  tone?: "dark" | "bone";
  cta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function EmptyState({
  code,
  title,
  description,
  statusLabel = "CATALOG PENDING",
  currencyNote = "STORE CURRENCY // INR (₹)",
  tone = "dark",
  cta,
  secondaryCta,
  className = "",
}: EmptyStateProps) {
  const isBone = tone === "bone";

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "p-7 sm:p-10 lg:p-14",
        isBone
          ? "hairline-dark-box bg-canvas/[0.03]"
          : "hairline-box bg-charcoal/35",
        className,
      ].join(" ")}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-3 pb-6 ${
          isBone ? "hairline-dark-b" : "hairline-b"
        }`}
      >
        <span
          className={`label-archival ${
            isBone ? "text-canvas/60" : "text-stone"
          }`}
        >
          {code}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <span
            className={`label-archival ${
              isBone ? "text-canvas/60" : "text-stone"
            }`}
          >
            {currencyNote}
          </span>
          <span
            className={`label-archival px-2.5 py-1 border ${
              isBone
                ? "text-canvas border-canvas/30"
                : "text-bone/90 border-stone/40"
            }`}
          >
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pt-8 items-end">
        <div className="lg:col-span-8 space-y-4">
          <h3
            className={`display-heading text-[clamp(2rem,4.5vw,3.5rem)] ${
              isBone ? "text-canvas" : "text-bone"
            }`}
          >
            {title}
          </h3>
          <p
            className={`text-sm sm:text-base max-w-2xl leading-relaxed ${
              isBone ? "text-canvas/75" : "text-muted"
            }`}
          >
            {description}
          </p>
        </div>

        {(cta || secondaryCta) && (
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            {cta ? (
              <Link
                href={cta.href}
                className={`inline-flex items-center gap-2 border px-5 py-3 label-archival transition-colors duration-200 ${
                  isBone
                    ? "border-canvas bg-canvas text-bone hover:bg-transparent hover:text-canvas"
                    : "border-bone bg-bone text-canvas hover:bg-transparent hover:text-bone"
                }`}
              >
                <span>{cta.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : null}
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className={`inline-flex items-center gap-2 px-5 py-3 label-archival transition-colors duration-200 ${
                  isBone
                    ? "hairline-dark-box text-canvas hover:border-canvas"
                    : "hairline-box text-bone hover:border-bone"
                }`}
              >
                <span>{secondaryCta.label}</span>
              </Link>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
