import type { NavigationItem } from "@oddones/ui";

export const headerNavItems = [
  { label: "Blog", href: "/" },
  { label: "About", href: "/about" },
] satisfies NavigationItem[];

export const footerNavItems = [
  {
    label: "Explore",
    children: [
      { label: "All stories", href: "/#latest-stories" },
      { label: "Articles", href: "/?kind=article#latest-stories" },
      { label: "Case studies", href: "/?kind=caseStudy#latest-stories" },
      { label: "Experiments", href: "/?kind=experiment#latest-stories" },
    ],
  },
  {
    label: "Odd Ones Studio",
    children: [{ label: "About", href: "/about" }],
  },
] satisfies NavigationItem[];
