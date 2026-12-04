import { cn } from "cn";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";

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

type AnimatedArrowIconProps = {
  direction: keyof typeof arrows;
};

function AnimatedArrowIcon({ direction }: AnimatedArrowIconProps) {
  const { icon: Icon, exit, enter } = arrows[direction];

  const base = "col-start-1 row-start-1 motion-safe:transition-transform duration-slow ease-smooth";

  return (
    <span className="inline-grid shrink-0 overflow-hidden" aria-hidden>
      <Icon className={cn(base, exit)} />

      <Icon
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

export const AnimatedArrowUpRight = () => <AnimatedArrowIcon direction="up-right" />;

export const AnimatedArrowDown = () => <AnimatedArrowIcon direction="down" />;

export const AnimatedArrowRight = () => <AnimatedArrowIcon direction="right" />;

export const AnimatedArrowUp = () => <AnimatedArrowIcon direction="up" />;

export const AnimatedArrowLeft = () => <AnimatedArrowIcon direction="left" />;
