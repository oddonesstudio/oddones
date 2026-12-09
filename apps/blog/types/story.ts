import type { RichText } from "./richText";

export type StoryKind = "article" | "caseStudy" | "experiment";

export type StoryTopic = {
  title: string;
  slug: string;
};

export type StoryImage = {
  src: string;
  alt: string;
};

export type StoryAction = {
  label: string;
  href: string;
};

export type Story = {
  title: string;
  slug: string;
  kind: StoryKind;
  description: string;
  image: StoryImage;
  publishedAt: string;
  topics: StoryTopic[];
  body: RichText;
  primaryAction?: StoryAction;
  secondaryAction?: StoryAction;
};
