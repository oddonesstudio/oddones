import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { Button as ButtonPrimitive } from "#primitives/button";

type BaseContentProps =
  | {
      size?: "default";
      children: ReactNode;
      leadingIcon?: LucideIcon;
      trailingIcon?: LucideIcon;
    }
  | {
      size: "icon";
      children?: never;
      leadingIcon: LucideIcon;
      trailingIcon?: never;
      "aria-label": string;
    };

type BaseButtonProps = BaseContentProps & {
  variant?: "primary" | "secondary";
  className?: string;
};

type ActionButtonProps = BaseButtonProps &
  Omit<ComponentProps<"button">, keyof BaseButtonProps> & {
    kind?: "action";
    href?: never;
  };

type AnchorButtonProps = BaseButtonProps &
  Omit<ComponentProps<"a">, keyof BaseButtonProps | "href"> & {
    href: string;
  } & ({ kind: "anchor" } | { kind: "external" });

type InternalButtonProps = BaseButtonProps &
  Omit<ComponentProps<typeof Link>, keyof BaseButtonProps> & {
    kind: "internal";
  };

export type ButtonProps = ActionButtonProps | AnchorButtonProps | InternalButtonProps;

export function Button(props: ButtonProps) {
  const {
    children,
    variant,
    size,
    className,
    leadingIcon: LeadingIcon,
    trailingIcon: TrailingIcon,
  } = props;

  const content = (
    <>
      {LeadingIcon && <LeadingIcon aria-hidden="true" />}
      {size !== "icon" && children}
      {size !== "icon" && TrailingIcon && <TrailingIcon aria-hidden="true" />}
    </>
  );

  const primitiveProps = {
    variant,
    className,
    size,
  };

  if (props.kind === "internal") {
    const { kind, leadingIcon, trailingIcon, variant, size, className, children, ...linkProps } =
      props;

    return (
      <ButtonPrimitive {...primitiveProps} asChild>
        <Link {...linkProps}>{content}</Link>
      </ButtonPrimitive>
    );
  }

  if (props.kind === "anchor" || props.kind === "external") {
    const { kind, leadingIcon, trailingIcon, variant, size, className, children, ...anchorProps } =
      props;

    return (
      <ButtonPrimitive {...primitiveProps} asChild>
        <a {...anchorProps}>{content}</a>
      </ButtonPrimitive>
    );
  }

  const {
    kind,
    href,
    leadingIcon,
    trailingIcon,
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    type = "button",
    ...buttonProps
  } = props;

  return (
    <ButtonPrimitive {...primitiveProps} {...buttonProps} type={type}>
      {content}
    </ButtonPrimitive>
  );
}
