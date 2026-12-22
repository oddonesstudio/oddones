import type { ReactNode } from "react";

import { Section, SectionHeader, type SectionHeaderProps } from "#layouts";

type HeroProps = Omit<SectionHeaderProps, "headingAs" | "alignment"> & {
  id?: string;
  className?: string;
  featuredContent?: ReactNode;
};

export function Hero({ id, className, featuredContent, ...props }: HeroProps) {
  return (
    <Section
      id={id}
      className={className}
      header={<SectionHeader {...props} headingAs="h1" alignment="center" />}
    >
      {featuredContent}
    </Section>
  );
}
