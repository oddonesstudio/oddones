"use client";

import { CTAButton } from "@oddones/ui";

import { EyeOff } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export function SanityPreviewExit() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isEmbedded, setIsEmbedded] = useState<boolean | null>(null);

  // Hide the exit control inside embedded previews, but keep it
  // visible when Presentation opens the preview in a separate tab.
  useEffect(() => {
    setIsEmbedded(window.self !== window.top);
  }, []);

  if (isEmbedded !== false) return null;

  const queryString = searchParams.toString();
  const currentPath = `${pathname}${queryString ? `?${queryString}` : ""}`;
  const exitUrl = `/api/draft-mode/disable?redirect=${encodeURIComponent(currentPath)}`;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-3 rounded-xl border border-border bg-background p-3 shadow-lg">
      <span className="body-sm text-muted-foreground">Preview enabled</span>
      <CTAButton
        label="Exit preview"
        kind="external"
        href={exitUrl}
        leadingIcon={EyeOff}
        target="_self"
      />
    </div>
  );
}
