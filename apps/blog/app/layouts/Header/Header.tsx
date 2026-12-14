"use client";

import { Header as SharedHeader } from "@oddones/ui";
import { cn } from "cn";
import { useEffect, useState } from "react";

import { headerNavItems } from "@/config/navigation";
import { LogoTab } from "./LogoTab";

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    let previousScrollY = Math.max(0, window.scrollY);

    setIsAtTop(previousScrollY === 0);

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);

      if (currentScrollY === previousScrollY) return;

      setIsAtTop(currentScrollY === 0);
      setHidden(currentScrollY > previousScrollY && currentScrollY > 100);

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <SharedHeader
      logo={<LogoTab isExtended={isAtTop} />}
      hasThemeToggle
      navItems={headerNavItems}
      className={cn(
        "motion-safe:transition-transform motion-safe:duration-400",
        hidden
          ? "motion-safe:-translate-y-full motion-safe:ease-in"
          : "translate-y-0 motion-safe:ease-out",
        "focus-within:translate-y-0",
        !isAtTop && "shadow-[0_1px_0_0_var(--color-border)]",
      )}
    />
  );
}
