import { cn } from "cn";
import type { ComponentProps, ReactNode } from "react";

import { NavigationMenu } from "#components/NavigationMenu";
import { ThemeToggle } from "#components/ThemeToggle";

import type { NavigationItem } from "../../types";
import { Container } from "../Container";

export type HeaderProps = Omit<ComponentProps<"header">, "children"> & {
  logo: ReactNode;
  hasThemeToggle?: boolean;
  navItems?: NavigationItem[];
};

export function Header({
  logo,
  hasThemeToggle = false,
  navItems = [],
  className,
  ...props
}: HeaderProps) {
  return (
    <header
      className={cn("sticky top-0 z-20 h-header border-b bg-background", className)}
      {...props}
    >
      <Container className="flex h-full items-center justify-between gap-4">
        {logo}

        <div className="flex items-center gap-4">
          {navItems.length > 0 && <NavigationMenu items={navItems} />}
          {hasThemeToggle && <ThemeToggle />}
        </div>
      </Container>
    </header>
  );
}
