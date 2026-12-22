import { cva } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps, ComponentType } from "react";
import { cn } from "tailwind-variants";

import { Button as ButtonPrimitive } from "#primitives/button";

type BaseCTAButtonProps = {
  label: string;
  variant?: "primary" | "secondary";
  leadingIcon?: ComponentType;
  trailingIcon?: ComponentType;
  className?: string;
};

type OmittedProps = keyof BaseCTAButtonProps | "children";

type ActionCTAButtonProps = BaseCTAButtonProps &
  Omit<ComponentProps<"button">, OmittedProps> & {
    kind?: "action";
    href?: never;
  };

type AnchorCTAButtonProps = BaseCTAButtonProps &
  Omit<ComponentProps<"a">, OmittedProps> & {
    kind: "anchor";
    href: string;
  };

type ExternalCTAButtonProps = BaseCTAButtonProps &
  Omit<ComponentProps<"a">, OmittedProps> & {
    kind: "external";
    href: string;
  };

type InternalCTAButtonProps = BaseCTAButtonProps &
  Omit<ComponentProps<typeof Link>, OmittedProps> & {
    kind: "internal";
  };

export type CTAButtonProps =
  | ActionCTAButtonProps
  | AnchorCTAButtonProps
  | ExternalCTAButtonProps
  | InternalCTAButtonProps;

const ctaButtonVariants = cva(
  [
    "group/button",
    "h-10 gap-2 px-4 py-2.5",
    "body-sm font-normal",
    "cursor-pointer transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "focus-visible:outline-foreground focus-visible:ring-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-foreground text-background hover:bg-foreground/80",
        secondary: [
          "border bg-transparent text-foreground",
          "hover:bg-accent hover:text-accent-foreground",
        ],
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export function CTAButton(props: CTAButtonProps) {
  const {
    label,
    variant,
    className,
    leadingIcon: LeadingIcon,
    trailingIcon: TrailingIcon,
    ...elementProps
  } = props;

  const content = (
    <>
      {LeadingIcon && <LeadingIcon aria-hidden="true" />}
      {label}
      {TrailingIcon && <TrailingIcon aria-hidden="true" />}
    </>
  );

  const primitiveProps = {
    variant: null,
    size: null,
    className: cn(ctaButtonVariants({ variant }), className),
  };

  if (elementProps.kind === "internal") {
    const { kind, ...rest } = elementProps;

    return (
      <ButtonPrimitive {...primitiveProps} asChild>
        <Link {...rest}>{content}</Link>
      </ButtonPrimitive>
    );
  }

  if (elementProps.kind === "anchor") {
    const { kind, ...rest } = elementProps;

    return (
      <ButtonPrimitive {...primitiveProps} asChild>
        <a {...rest}>{content}</a>
      </ButtonPrimitive>
    );
  }

  if (elementProps.kind === "external") {
    const {
      kind,
      target = "_blank",
      rel = target === "_blank" ? "noopener noreferrer" : undefined,
      ...rest
    } = elementProps;

    return (
      <ButtonPrimitive {...primitiveProps} asChild>
        <a {...rest} target={target} rel={rel}>
          {content}
        </a>
      </ButtonPrimitive>
    );
  }

  const { kind, href, type = "button", ...rest } = elementProps;

  return (
    <ButtonPrimitive {...primitiveProps} {...rest} type={type}>
      {content}
    </ButtonPrimitive>
  );
}
