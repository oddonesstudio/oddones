import { toPlainText } from "@portabletext/react";
import type { RichText } from "@/types";

export const getHeadingId = (key: string) => `heading-${key}`;

export function getHeadings(value: RichText) {
  return value.flatMap((block) => {
    if (block._type !== "block" || !("style" in block) || block.style !== "h2" || !block._key) {
      return [];
    }

    return [
      {
        id: getHeadingId(block._key),
        label: toPlainText([block]),
      },
    ];
  });
}
