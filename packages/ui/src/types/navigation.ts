export type NavigationLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavigationItem =
  | NavigationLink
  | {
      label: string;
      children: NavigationLink[];
    };
