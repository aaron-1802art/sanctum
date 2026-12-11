interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-5 ${className}`}>
      <div className="flex items-center justify-between gap-4 hairline-b pb-3">
        <span className="label-archival text-stone">
          {index} {"//"} {eyebrow}
        </span>
        <span className="label-archival text-stone/70 hidden sm:inline">
          SANCTUM ARCHIVE SYSTEM
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
        <h2 className="lg:col-span-8 display-heading text-bone text-[clamp(2.5rem,6vw,5.25rem)]">
          {title}
        </h2>
        {subtitle ? (
          <p className="lg:col-span-4 editorial-serif italic text-muted text-lg md:text-xl lg:pb-1">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
