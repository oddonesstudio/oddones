"use client";

import { cn } from "cn";
import { useEffect, useState } from "react";

type TableOfContentsProps = {
  headings: {
    id: string;
    label: string;
  }[];
};

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const updateActiveHeading = () => {
      const activeHeading = [...headings].reverse().find(({ id }) => {
        const element = document.getElementById(id);

        return element && element.getBoundingClientRect().top <= 120;
      });

      setActiveId(activeHeading?.id);
    };

    updateActiveHeading();

    window.addEventListener("scroll", updateActiveHeading, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveHeading);

    return () => {
      window.removeEventListener("scroll", updateActiveHeading);
      window.removeEventListener("resize", updateActiveHeading);
    };
  }, [headings]);

  if (!headings.length) return null;

  return (
    <div className="flex flex-col gap-6">
      <h3 className="body-md font-medium">On this page</h3>
      <nav aria-label="Table of contents">
        <ul className="flex flex-col border-l">
          {headings.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={activeId === id ? "location" : undefined}
                className={cn(
                  "body-sm block -ml-px border-l-2 py-2 pl-4 motion-safe:transition-colors",
                  activeId === id
                    ? "border-foreground text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
