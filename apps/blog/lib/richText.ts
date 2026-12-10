import { toPlainText } from "@portabletext/react";
import { stegaClean } from "next-sanity";

import type { RichText } from "@/types";

export const getHeadingId = (key: string) => `heading-${key}`;

export function getHeadings(value: RichText) {
  return value.flatMap((block) => {
    if (block._type !== "block" || block.style !== "h2") {
      return [];
    }

    return [
      {
        id: getHeadingId(block._key),
        label: stegaClean(toPlainText([block])),
      },
    ];
  });
}
