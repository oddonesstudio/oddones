import Image from "next/image";
import type { RichTextImage } from "@/types";

type ImageBlockProps = Omit<RichTextImage, "_type" | "_key">;

export function ImageBlock({ src, alt, width, height, caption }: ImageBlockProps) {
  return (
    <figure className="flex flex-col gap-3">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1440px) 792px, (min-width: 1024px) 66vw, 100vw"
        className="h-auto w-full rounded-xl border"
      />

      {caption && <figcaption className="body-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}
