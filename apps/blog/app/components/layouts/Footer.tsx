import { Footer as SharedFooter } from "@oddones/ui";

import { footerNavItems } from "@/config/navigation";
import type { SITE_SETTINGS_QUERY_RESULT } from "@/lib/sanity/sanity.types";

type FooterProps = Pick<NonNullable<SITE_SETTINGS_QUERY_RESULT>, "title" | "tagline">;

export function Footer({ title, tagline }: FooterProps) {
  return (
    <SharedFooter
      logo={<span className="heading-lg">Odd Ones</span>}
      tagline={tagline ?? undefined}
      navItems={footerNavItems}
      copyright={`© ${new Date().getFullYear()} ${title}. All rights reserved.`}
    />
  );
}
