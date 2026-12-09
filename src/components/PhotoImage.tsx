import Image from "next/image";
import { localPhotoSrc, pexelsSized, type Photo } from "@/content/photos";

type Props = { photo: Photo; sizes: string; className?: string; large?: boolean };

/**
 * One photograph from either source. Files in public/photos go through
 * next/image. Pexels photos come straight from the Pexels CDN, which resizes
 * them itself, so a plain img with srcset avoids double optimisation.
 */
export default function PhotoImage({ photo: p, sizes, className, large }: Props) {
  if (p.file !== undefined) {
    return <Image src={localPhotoSrc(p.file)} width={p.width} height={p.height} sizes={sizes} alt={p.alt} className={className} />;
  }
  const id = p.pexelsId;
  const widths = large ? [1200, 2000, 2800] : [480, 800, 1200];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={pexelsSized(id, widths[1])}
      srcSet={widths.map((w) => `${pexelsSized(id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={p.alt}
      loading={large ? undefined : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
