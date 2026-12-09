"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

import type { StoryFilter } from "@/lib/stories";

const filters = [
  { label: "All stories", value: "all" },
  { label: "Case studies", value: "caseStudy" },
  { label: "Experiments", value: "experiment" },
  { label: "Articles", value: "article" },
] as const satisfies readonly {
  label: string;
  value: StoryFilter;
}[];

type StoryFiltersProps = {
  activeFilter?: StoryFilter;
};

export function StoryFilters({ activeFilter = "all" }: StoryFiltersProps) {
  const navRef = useRef<HTMLElement>(null);

  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
  } | null>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const activeLink = nav.querySelector<HTMLAnchorElement>(`[data-filter="${activeFilter}"]`);
    if (!activeLink) return;

    const updateIndicator = () => {
      setIndicator({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
      });
    };

    updateIndicator();

    const observer = new ResizeObserver(updateIndicator);

    observer.observe(nav);

    nav.querySelectorAll("a").forEach((link) => {
      observer.observe(link);
    });

    return () => observer.disconnect();
  }, [activeFilter]);

  return (
    <nav
      ref={navRef}
      aria-label="Filter stories"
      className="relative flex gap-4 overflow-x-auto border-b"
    >
      {filters.map(({ label, value }) => (
        <Link
          key={value}
          data-filter={value}
          href={value === "all" ? "/" : `/?kind=${value}`}
          aria-current={activeFilter === value ? "true" : undefined}
          scroll={false}
          className="body-sm whitespace-nowrap py-3 text-muted-foreground motion-safe:transition-colors hover:text-foreground aria-current:text-foreground"
        >
          {label}
        </Link>
      ))}

      {indicator && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 h-0.5 bg-foreground motion-safe:transition-[left,width] duration-400 ease-smooth"
          style={indicator}
        />
      )}
    </nav>
  );
}
