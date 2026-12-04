import { cn } from "cn";
import type { ComponentProps } from "react";

export function Section({ children, className, ...props }: ComponentProps<"section">) {
  return (
    <section className={cn("w-full scroll-mt-header py-section", className)} {...props}>
      {children}
    </section>
  );
}
