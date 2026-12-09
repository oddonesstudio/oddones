import type { NavigationItem } from "@oddones/ui";

export const headerNavItems = [
  { label: "Blog", href: "/" },
  { label: "About", href: "/about" },
] satisfies NavigationItem[];

export const footerNavItems = [
  {
    label: "Explore",
    children: [
      { label: "All stories", href: "/#explore" },
      { label: "Case studies", href: "/?kind=caseStudy#explore" },
      { label: "Experiments", href: "/?kind=experiment#explore" },
      { label: "Articles", href: "/?kind=article#explore" },
    ],
  },
  {
    label: "Odd Ones",
    children: [{ label: "About", href: "/about" }],
  },
] satisfies NavigationItem[];
