import {
  CTAButton as SharedCTAButton,
  type CTAButtonProps as SharedCTAButtonProps,
} from "@oddones/ui";

import { tv, type VariantProps } from "tailwind-variants";

const styles = tv({
  base: "rounded-full uppercase",
  variants: {
    size: {
      default: "",
      lg: "h-14 text-3xl font-light [&_svg]:size-6!",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type CTAButtonProps = SharedCTAButtonProps & VariantProps<typeof styles>;

export function CTAButton({ className, size, ...props }: CTAButtonProps) {
  return <SharedCTAButton {...props} className={styles({ size, className })} />;
}
