import { getImageDimensions } from "@sanity/asset-utils";
import Image from "next/image";

import { urlFor } from "@/lib/sanity/image";
import type { RichTextImage } from "@/types";

type ImageBlockProps = {
  image: RichTextImage;
};

export function ImageBlock({ image }: ImageBlockProps) {
  if (!image.asset?._ref) return null;

  const dimensions = getImageDimensions(image.asset._ref);

  const width = Math.round(
    dimensions.width * (1 - (image.crop?.left ?? 0) - (image.crop?.right ?? 0)),
  );

  const height = Math.round(
    dimensions.height * (1 - (image.crop?.top ?? 0) - (image.crop?.bottom ?? 0)),
  );

  const imageUrl = urlFor(image).width(1600).url();

  return (
    <figure className="flex flex-col gap-3">
      <Image
        src={imageUrl}
        alt={image.alt ?? ""}
        width={width}
        height={height}
        sizes="(min-width: 1440px) 792px, (min-width: 1024px) 66vw, 100vw"
        className="h-auto w-full rounded-xl border"
      />

      {image.caption && (
        <figcaption className="body-sm text-muted-foreground">{image.caption}</figcaption>
      )}
    </figure>
  );
}
