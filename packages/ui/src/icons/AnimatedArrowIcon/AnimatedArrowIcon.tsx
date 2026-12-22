import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  type LucideProps,
} from "lucide-react";
import { cn } from "tailwind-variants";

const arrows = {
  "up-right": {
    icon: ArrowUpRight,
    exit: "motion-safe:group-hover/button:translate-x-full motion-safe:group-hover/button:-translate-y-full",
    enter: "-translate-x-full translate-y-full",
  },
  down: {
    icon: ArrowDown,
    exit: "motion-safe:group-hover/button:translate-y-full",
    enter: "-translate-y-full",
  },
  right: {
    icon: ArrowRight,
    exit: "motion-safe:group-hover/button:translate-x-full",
    enter: "-translate-x-full",
  },
  up: {
    icon: ArrowUp,
    exit: "motion-safe:group-hover/button:-translate-y-full",
    enter: "translate-y-full",
  },
  left: {
    icon: ArrowLeft,
    exit: "motion-safe:group-hover/button:-translate-x-full",
    enter: "translate-x-full",
  },
} as const;

type AnimatedArrowProps = Pick<LucideProps, "size" | "className">;

type AnimatedArrowIconProps = AnimatedArrowProps & {
  direction: keyof typeof arrows;
};

function AnimatedArrowIcon({ className, direction, size }: AnimatedArrowIconProps) {
  const { icon: Icon, exit, enter } = arrows[direction];

  const base = "col-start-1 row-start-1 motion-safe:transition-transform ease-in";

  return (
    <span className={cn("inline-grid shrink-0 overflow-hidden", className)} aria-hidden>
      <Icon size={size} className={cn(base, exit)} />

      <Icon
        size={size}
        className={cn(
          base,
          enter,
          "motion-safe:group-hover/button:translate-x-0",
          "motion-safe:group-hover/button:translate-y-0",
        )}
      />
    </span>
  );
}

export const AnimatedArrowUpRight = (props: AnimatedArrowProps) => (
  <AnimatedArrowIcon {...props} direction="up-right" />
);

export const AnimatedArrowDown = (props: AnimatedArrowProps) => (
  <AnimatedArrowIcon {...props} direction="down" />
);

export const AnimatedArrowRight = (props: AnimatedArrowProps) => (
  <AnimatedArrowIcon {...props} direction="right" />
);

export const AnimatedArrowUp = (props: AnimatedArrowProps) => (
  <AnimatedArrowIcon {...props} direction="up" />
);

export const AnimatedArrowLeft = (props: AnimatedArrowProps) => (
  <AnimatedArrowIcon {...props} direction="left" />
);
