import { Button } from "@oddones/ui";
import type { ComponentProps } from "react";
import { cn } from "tailwind-variants";

export interface BookingFooterProps {
  primaryAction?: ComponentProps<typeof Button>;
  secondaryAction?: ComponentProps<typeof Button>;
  className?: string;
  status?: string;
}

export function BookingFooter({
  primaryAction,
  secondaryAction,
  className,
  status,
}: BookingFooterProps) {
  return (
    <footer className={cn("flex w-full flex-col gap-4", className)}>
      <div className={cn("flex w-full gap-3", secondaryAction ? "justify-between" : "justify-end")}>
        {secondaryAction && (
          <Button
            type="button"
            variant="secondary"
            {...secondaryAction}
            className={cn("max-md:flex-1", secondaryAction.className)}
          />
        )}

        {primaryAction && (
          <Button
            type="button"
            {...primaryAction}
            className={cn("max-md:flex-1", primaryAction.className)}
          />
        )}
      </div>

      {status && (
        <p aria-live="polite" className="body-sm text-muted-foreground text-right">
          {status}
        </p>
      )}
    </footer>
  );
}
