import Image from "next/image";
import type { EditorialPhoto } from "@/lib/editorial/media";

export type MediaAspectRatio =
  | "4/5"
  | "3/4"
  | "2/3"
  | "16/10"
  | "16/9"
  | "1/1";

export interface MediaImageAsset {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  objectPosition?: string;
  monochrome?: boolean;
}

interface MediaFrameProps {
  photo?: EditorialPhoto;
  image?: MediaImageAsset | null;
  aspectRatio?: MediaAspectRatio;
  caption?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  captionTone?: "dark" | "bone";
}

const ASPECT_CLASSES: Record<MediaAspectRatio, string> = {
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "2/3": "aspect-[2/3]",
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "1/1": "aspect-square",
};

/**
 * Clean fashion editorial photograph container.
 * Renders verified campaign photography with subtle hover motion and zero technical clutter.
 */
export function MediaFrame({
  photo,
  image = null,
  aspectRatio = "4/5",
  caption,
  priority = false,
  sizes,
  className = "",
  captionTone = "dark",
}: MediaFrameProps) {
  const resolved = image ?? photo;
  const resolvedCaption = caption ?? photo?.caption;
  const isMonochrome = resolved?.monochrome ?? false;

  return (
    <figure className={`group flex flex-col gap-3 ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-charcoal ${ASPECT_CLASSES[aspectRatio]}`}
      >
        {resolved ? (
          <Image
            src={resolved.src}
            alt={resolved.alt}
            fill
            priority={priority || (image?.priority ?? false)}
            sizes={
              sizes ??
              image?.sizes ??
              "(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 45vw"
            }
            style={{
              objectPosition: resolved.objectPosition ?? "50% 25%",
            }}
            className={[
              "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
              isMonochrome ? "grayscale contrast-[1.07]" : "contrast-[1.02]",
            ].join(" ")}
          />
        ) : (
          <div className="h-full w-full bg-charcoal" aria-hidden="true" />
        )}
      </div>

      {resolvedCaption ? (
        <figcaption
          className={`editorial-serif italic text-sm ${
            captionTone === "bone" ? "text-canvas/70" : "text-muted"
          }`}
        >
          {resolvedCaption}
        </figcaption>
      ) : null}
    </figure>
  );
}
