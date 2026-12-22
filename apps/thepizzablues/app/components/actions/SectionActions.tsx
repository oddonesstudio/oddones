import { ArrowDown, ExternalLink } from "lucide-react";
import { stegaClean } from "next-sanity";

import type { getHomePage } from "@/lib/sanity/data";

import { BookingCTAButton } from "./BookingCTAButton";
import { CTAButton } from "./CTAButton";

type HomePage = NonNullable<Awaited<ReturnType<typeof getHomePage>>>;
type Action = NonNullable<HomePage["hero"]["primaryAction"]>;

type SectionActionsProps = {
  primaryAction?: Action;
  secondaryAction?: Action;
};

function renderAction(action: Action | undefined, variant: "primary" | "secondary") {
  if (!action?.label) return null;

  switch (stegaClean(action.kind)) {
    case "booking":
      return <BookingCTAButton label={action.label} variant={variant} />;

    case "external": {
      const href = stegaClean(action.href);

      if (!href || !/^https?:\/\/[^\s]+$/i.test(href)) return null;

      return (
        <CTAButton
          label={action.label}
          variant={variant}
          kind="external"
          href={href}
          trailingIcon={ExternalLink}
        />
      );
    }

    case "anchor": {
      const anchor = stegaClean(action.anchor?.current);

      if (!anchor) return null;

      return (
        <CTAButton
          label={action.label}
          variant={variant}
          kind="anchor"
          href={`#${anchor}`}
          trailingIcon={ArrowDown}
        />
      );
    }

    default:
      return null;
  }
}

export function SectionActions({ primaryAction, secondaryAction }: SectionActionsProps) {
  return (
    <>
      {renderAction(primaryAction, "primary")}
      {renderAction(secondaryAction, "secondary")}
    </>
  );
}
