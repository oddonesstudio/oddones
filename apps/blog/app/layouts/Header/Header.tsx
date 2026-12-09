"use client";

import { Header as SharedHeader } from "@oddones/ui";
import { cn } from "cn";
import Link from "next/link";
import { useEffect, useState } from "react";
import { headerNavItems } from "@/config/navigation";

export function Header() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let previousScrollY = Math.max(0, window.scrollY);

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);

      if (currentScrollY === previousScrollY) return;

      setHidden(currentScrollY > previousScrollY && currentScrollY > 100);

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <SharedHeader
      logo={<Link href="/">LOGO</Link>}
      hasThemeToggle
      navItems={headerNavItems}
      className={cn(
        "motion-safe:transition-transform motion-safe:duration-400",
        hidden
          ? "motion-safe:-translate-y-full motion-safe:ease-in"
          : "translate-y-0 motion-safe:ease-out",
        "focus-within:translate-y-0",
      )}
    />
  );
}
