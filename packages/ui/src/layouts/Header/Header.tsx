import { cn } from "cn";
import type { ComponentProps } from "react";

import { Container } from "../Container";

export function Header({ children, className, ...props }: ComponentProps<"header">) {
  return (
    <header className={cn("sticky top-0 z-20 h-header bg-background", className)} {...props}>
      <Container className="flex h-full items-center justify-between gap-4">{children}</Container>
    </header>
  );
}
