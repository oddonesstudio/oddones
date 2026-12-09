"use client";

import { Button } from "@oddones/ui";
import { EyeOff } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useIsPresentationTool } from "next-sanity/hooks";

export function SanityPreviewExit() {
  const isPresentationTool = useIsPresentationTool();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (isPresentationTool) return null;

  const queryString = searchParams.toString();
  const currentPath = `${pathname}${queryString ? `?${queryString}` : ""}`;
  const exitUrl = `/api/draft-mode/disable?redirect=${encodeURIComponent(currentPath)}`;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-3 rounded-xl border border-border bg-background p-3 shadow-lg">
      <span className="body-sm text-muted-foreground">Preview enabled</span>
      <Button kind="external" href={exitUrl} leadingIcon={EyeOff}>
        Exit preview
      </Button>
    </div>
  );
}
