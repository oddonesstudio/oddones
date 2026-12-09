import { PortableText } from "@portabletext/react";
import { cn } from "cn";
import type { RichText as RichTextValue } from "@/types";

import { components } from "./components";

type RichTextProps = {
  value: RichTextValue | null;
  className?: string;
};

export function RichText({ value, className }: RichTextProps) {
  if (!value?.length) return null;

  return (
    <div className={cn("flex min-w-0 flex-col gap-6", className)}>
      <PortableText value={value} components={components} />
    </div>
  );
}
