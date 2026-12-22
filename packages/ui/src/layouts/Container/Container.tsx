import type { ComponentProps } from "react";
import { cn } from "tailwind-variants";

export function Container({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("mx-auto w-full max-w-page px-gutter", className)} {...props}>
      {children}
    </div>
  );
}
