import type { StoryKind, StorySummary } from "@/types";

export const storyKindLabels = {
  article: "Article",
  caseStudy: "Case study",
  experiment: "Experiment",
} as const satisfies Record<StoryKind, string>;

export type StoryFilter = "all" | StoryKind;

export function isStoryKind(value: unknown): value is StoryKind {
  return typeof value === "string" && Object.hasOwn(storyKindLabels, value);
}

// Story collections are ordered by publication date (newest first).
export function getRelatedStories(story: StorySummary, stories: StorySummary[], limit = 3) {
  const topicSlugs = new Set(story.topics?.map((topic) => topic.slug));

  return stories
    .filter(
      (item) =>
        item.slug !== story.slug && item.topics?.some((topic) => topicSlugs.has(topic.slug)),
    )
    .slice(0, limit);
}

// Story collections are ordered by publication date (newest first).
export function getNextStory(story: StorySummary, stories: StorySummary[]) {
  const index = stories.findIndex((item) => item.slug === story.slug);

  return index === -1 ? undefined : stories[index + 1];
}
