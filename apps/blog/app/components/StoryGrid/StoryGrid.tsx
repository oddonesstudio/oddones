"use client";

import { AnimatePresence, motion } from "motion/react";
import type { StorySummary } from "@/types";
import { StoryCard } from "../StoryCard";

type StoryGridProps = {
  stories: StorySummary[];
};

export function StoryGrid({ stories }: StoryGridProps) {
  if (!stories.length) {
    return <p className="body-md py-8 text-muted-foreground">No stories to explore just yet!</p>;
  }

  return (
    <div className="relative grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout" initial={false}>
        {stories.map((story) => (
          <motion.div
            key={story.slug}
            layout="position"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{
              duration: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <StoryCard story={story} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
