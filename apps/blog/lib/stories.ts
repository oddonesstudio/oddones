import type { Story, StoryKind } from "@/types";

export const storyKindLabels = {
  article: "Article",
  caseStudy: "Case study",
  experiment: "Experiment",
} as const;

export type StoryFilter = "all" | StoryKind;

export function isStoryKind(value: unknown): value is StoryKind {
  return typeof value === "string" && Object.hasOwn(storyKindLabels, value);
}

export function getRelatedStories(story: Story, stories: Story[], limit = 3) {
  const topicSlugs = new Set(story.topics.map((topic) => topic.slug));

  return stories
    .filter(
      (item) => item.slug !== story.slug && item.topics.some((topic) => topicSlugs.has(topic.slug)),
    )
    .slice(0, limit);
}

export function getNextStory(story: Story, stories: Story[]) {
  const sortedStories = [...stories].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );

  const index = sortedStories.findIndex((item) => item.slug === story.slug);

  return index === -1 ? undefined : sortedStories[index + 1];
}
