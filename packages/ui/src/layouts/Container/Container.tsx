import { cn } from "cn";
import type { ComponentProps } from "react";

export function Container({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("mx-auto w-full max-w-content px-gutter", className)} {...props}>
      {children}
    </div>
  );
}
