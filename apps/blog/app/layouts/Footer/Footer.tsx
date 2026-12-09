import { Footer as SharedFooter } from "@oddones/ui";
import Link from "next/link";

import { footerNavItems } from "@/config/navigation";

export function Footer() {
  return (
    <SharedFooter
      logo={<Link href="/">LOGO</Link>}
      tagline="Case studies, articles and experiments."
      navItems={footerNavItems}
      copyright={`© ${new Date().getFullYear()} Odd Ones. All rights reserved.`}
    />
  );
}
