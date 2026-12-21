"use client";

import { Header as SharedHeader } from "@oddones/ui";
import Image from "next/image";
import Link from "next/link";

import { useEffect, useState } from "react";
import { tv } from "tailwind-variants";

const styles = tv({
  base: "motion-safe:transition-transform motion-safe:duration-400 focus-within:translate-y-0",
  variants: {
    hidden: {
      true: "motion-safe:-translate-y-full motion-safe:ease-in",
      false: "translate-y-0 motion-safe:ease-out",
    },
  },
  defaultVariants: {
    hidden: false,
  },
});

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

  const handleMouseEnter = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <SharedHeader
      onMouseEnter={handleMouseEnter}
      logo={
        <Link href="/">
          <Image
            src="/images/header-logo.svg"
            alt="The Pizza Blues"
            width={380}
            height={104}
            className="h-[calc(var(--spacing-header)-1em)] w-auto"
          />
        </Link>
      }
      className={styles({ hidden })}
    />
  );
}
