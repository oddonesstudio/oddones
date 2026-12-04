"use client";

import { Header as HeaderPrimitive, ThemeToggle } from "@oddones/ui";
import { cn } from "cn";
import { useEffect, useState } from "react";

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
    <HeaderPrimitive
      className={cn(
        "motion-safe:transition-transform motion-safe:duration-400",
        hidden
          ? "motion-safe:-translate-y-full motion-safe:ease-in"
          : "translate-y-0 motion-safe:ease-out",
        "focus-within:translate-y-0",
      )}
    >
      <span>LOGO</span>
      <ThemeToggle />
    </HeaderPrimitive>
  );
}
