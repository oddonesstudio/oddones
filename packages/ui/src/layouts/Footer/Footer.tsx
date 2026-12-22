import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "tailwind-variants";

import type { NavigationItem } from "#types";

import { Container } from "../Container";

export type FooterProps = Omit<ComponentProps<"footer">, "children"> & {
  logo?: ReactNode;
  tagline?: string;
  navItems?: NavigationItem[];
  copyright?: string;
};

export function Footer({
  logo,
  tagline,
  navItems = [],
  copyright,
  className,
  ...props
}: FooterProps) {
  const hasBranding = Boolean(logo || tagline);
  const hasNavigation = navItems.length > 0;

  return (
    <footer className={cn("border-t bg-background", className)} {...props}>
      <Container className="flex flex-col gap-12 py-section">
        {(hasBranding || hasNavigation) && (
          <div className={cn("grid gap-12", hasBranding && hasNavigation && "lg:grid-cols-3")}>
            {hasBranding && (
              <div className="flex flex-col items-start gap-4">
                {logo}
                {tagline && <p className="body-sm max-w-60 text-muted-foreground">{tagline}</p>}
              </div>
            )}

            {hasNavigation && (
              <nav
                aria-label="Footer navigation"
                className={cn(
                  "grid grid-cols-2 gap-8 md:grid-cols-4",
                  hasBranding && "lg:col-span-2",
                )}
              >
                {navItems.map((item) => (
                  <div key={item.label} className="flex flex-col gap-4">
                    {"children" in item ? (
                      <>
                        <p className="body-md font-medium">{item.label}</p>

                        <ul className="flex flex-col gap-2">
                          {item.children.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className="body-sm text-muted-foreground transition-colors hover:text-foreground"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className="body-md transition-colors hover:text-muted-foreground"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>
            )}
          </div>
        )}

        {copyright && (
          <div className={cn((hasBranding || hasNavigation) && "border-t pt-8")}>
            <p className="body-sm text-muted-foreground">{copyright}</p>
          </div>
        )}
      </Container>
    </footer>
  );
}
