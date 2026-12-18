import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Override next/image sizes — use a column-aware value inside grids */
  sizes?: string;
};

/** Panoramic brand artwork — mint technical imagery */
export function BrandImage({
  src,
  alt,
  className,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, (max-width: 1440px) 70vw, 960px",
}: BrandImageProps) {
  return (
    <div
      className={cn(
        "relative aspect-[2.35/1] w-full overflow-hidden bg-hero-graphite",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-center"
      />
    </div>
  );
}

/** @deprecated Prefer BrandImage with explicit src */
export function DitherHero({
  className,
  label = "Mathnetica technical imagery",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <BrandImage
      src="/images/hero/terrain-intelligence-map.png"
      alt={label}
      className={className}
      sizes="(max-width: 1440px) 100vw, 1440px"
    />
  );
}
