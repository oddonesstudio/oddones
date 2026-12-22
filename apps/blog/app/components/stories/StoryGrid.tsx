"use client";

import { AnimatedArrowLeft, CTAButton } from "@oddones/ui";
import { AnimatePresence, motion } from "motion/react";
import type { StorySummary } from "@/types";

import { StoryCard } from "./StoryCard";

type StoryGridProps = {
  stories: StorySummary[];
};

export function StoryGrid({ stories }: StoryGridProps) {
  if (!stories.length) {
    return (
      <div className="flex flex-col items-center gap-4 py-section justify-center text-center">
        <h3 className="heading-lg">Nothing to see here!</h3>
        <p className="body-sm">More stories coming soon. </p>
        <CTAButton
          label="All stories"
          kind="internal"
          href="/#latest-stories"
          leadingIcon={AnimatedArrowLeft}
        />
      </div>
    );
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
