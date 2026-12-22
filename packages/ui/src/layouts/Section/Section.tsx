import type { ComponentProps, ReactNode } from "react";
import { cn } from "tailwind-variants";

import { Container } from "../Container";

type SectionProps = ComponentProps<"section"> & {
  header?: ReactNode;
};

export function Section({ children, className, header, ...props }: SectionProps) {
  return (
    <section
      className={cn("flex w-full scroll-mt-header flex-col gap-10 py-section lg:gap-20", className)}
      {...props}
    >
      {header && <Container>{header}</Container>}
      {children}
    </section>
  );
}
