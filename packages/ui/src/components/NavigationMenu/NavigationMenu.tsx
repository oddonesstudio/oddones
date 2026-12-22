"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "tailwind-variants";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "#primitives/accordion";
import { Button } from "#primitives/button";
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenu as NavigationMenuPrimitive,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "#primitives/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "#primitives/sheet";
import type { NavigationItem } from "#types";

export type NavigationMenuProps = {
  items: NavigationItem[];
  className?: string;
};

function DesktopNavigation({ items }: Pick<NavigationMenuProps, "items">) {
  const pathname = usePathname();

  return (
    <NavigationMenuPrimitive viewport={false}>
      <NavigationMenuList>
        {items.map((item) => (
          <NavigationMenuItem key={item.label}>
            {"children" in item ? (
              <>
                <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>

                <NavigationMenuContent className="left-auto right-0">
                  <ul
                    className={item.children.length > 4 ? "grid w-150 grid-cols-2 gap-2" : "w-96"}
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <NavigationMenuLink asChild active={pathname === child.href}>
                          <Link href={child.href}>
                            <span className="body-sm">{child.label}</span>

                            {child.description && (
                              <span className="body-sm line-clamp-2 text-muted-foreground">
                                {child.description}
                              </span>
                            )}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                asChild
                active={pathname === item.href}
                className={navigationMenuTriggerStyle()}
              >
                <Link href={item.href}>{item.label}</Link>
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenuPrimitive>
  );
}

const mobileNavigationItemStyles =
  "body-sm flex items-center rounded-md px-4 py-3 transition-colors hover:bg-accent";

function MobileNavigation({ items }: Pick<NavigationMenuProps, "items">) {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Open navigation">
          <Menu />
        </Button>
      </SheetTrigger>

      <SheetContent
        className="w-full max-w-none!"
        showCloseButton={false}
        aria-describedby={undefined}
      >
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <div className="flex h-header items-center justify-end px-gutter">
          <SheetClose asChild>
            <Button variant="outline" size="icon" aria-label="Close navigation">
              <X />
            </Button>
          </SheetClose>
        </div>
        <nav aria-label="Main navigation" className="min-h-0 flex-1 overflow-y-auto px-gutter">
          <Accordion type="single" collapsible>
            {items.map((item) =>
              "children" in item ? (
                <AccordionItem key={item.label} value={item.label} className="border-none">
                  <AccordionTrigger className={mobileNavigationItemStyles}>
                    {item.label}
                  </AccordionTrigger>

                  <AccordionContent>
                    <ul className="flex flex-col gap-1">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <SheetClose asChild>
                            <Link
                              href={child.href}
                              aria-current={pathname === child.href ? "page" : undefined}
                              className="flex flex-col gap-1 rounded-md p-3 hover:bg-accent aria-[current=page]:bg-accent"
                            >
                              <span className="body-sm">{child.label}</span>

                              {child.description && (
                                <span className="body-sm text-muted-foreground">
                                  {child.description}
                                </span>
                              )}
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <SheetClose key={item.href} asChild>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(mobileNavigationItemStyles, "aria-[current=page]:bg-accent")}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ),
            )}
          </Accordion>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function NavigationMenu({ items, className }: NavigationMenuProps) {
  if (!items.length) return null;

  return (
    <div className={className}>
      <div className="hidden lg:block">
        <DesktopNavigation items={items} />
      </div>

      <div className="lg:hidden">
        <MobileNavigation items={items} />
      </div>
    </div>
  );
}
