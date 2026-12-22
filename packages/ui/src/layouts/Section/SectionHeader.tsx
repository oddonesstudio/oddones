import type { ReactNode } from "react";
import { tv } from "tailwind-variants";

const styles = tv({
  slots: {
    base: "flex flex-col gap-8",
    textWrapper: "flex flex-col gap-2",
    actionsWrapper: "flex flex-wrap gap-4",
  },
  variants: {
    alignment: {
      left: {},
      center: {
        base: "text-center items-center",
        textWrapper: "items-center",
        actionsWrapper: "justify-center",
      },
    },
  },
  defaultVariants: {
    alignment: "left",
  },
});

export type SectionHeaderProps = {
  eyebrow?: string;
  heading: string;
  headingAs?: "h1" | "h2";
  supportingText?: string;
  actions?: ReactNode;
  alignment?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  heading,
  headingAs: Heading = "h2",
  supportingText,
  actions,
  alignment,
}: SectionHeaderProps) {
  const { base, textWrapper, actionsWrapper } = styles({ alignment });
  return (
    <div className={base()}>
      <div className={textWrapper()}>
        {eyebrow && <span className="body-md text-muted-foreground uppercase">{eyebrow}</span>}
        <Heading className="display text-balance">{heading}</Heading>
        {supportingText && (
          <p className="body-lg max-w-xl text-muted-foreground text-pretty">{supportingText}</p>
        )}
      </div>
      {actions && <div className={actionsWrapper()}>{actions}</div>}
    </div>
  );
}
