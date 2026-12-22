import { cn } from "tailwind-variants";

type DividerProps = {
  className?: string;
};

export function Divider({ className }: DividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "w-full h-[calc(var(--divider-size)*3)]",
        "bg-size-[calc(var(--divider-size)*2)_calc(var(--divider-size)*2)]",
        "bg-[conic-gradient(at_50%_50%,var(--foreground)_25%,transparent_0_50%,var(--foreground)_0_75%,transparent_0)]",
        className,
      )}
    />
  );
}
