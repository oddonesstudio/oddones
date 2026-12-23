import type { StoryResult } from "@/types";

import { mockRichText } from "./richText";

export const mockCaseStudy: StoryResult = {
  title: "Title goes here",
  slug: "mock-case-study",
  kind: "caseStudy",
  description: "Description goes here.",
  image: {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: "image-48011fdf861ddacb0f76d264c48fb4121f1f83ed-1200x630-jpg",
    },
    alt: "Placeholder image",
  },
  publishedAt: "2026-12-08T00:00:00Z",
  topics: [
    {
      title: "Topic 1",
      slug: "topic-1",
    },
    {
      title: "Topic 2",
      slug: "topic-2",
    },
  ],
  body: mockRichText,
  primaryAction: {
    _type: "action",
    label: "View demo",
    href: "https://example.com",
  },
  secondaryAction: {
    _type: "action",
    label: "View source",
    href: "https://github.com/example",
  },
  seo: null,
};

export const mockExperiment: StoryResult = {
  ...mockCaseStudy,
  title: "Example experiment",
  slug: "mock-experiment",
  kind: "experiment",
  publishedAt: "2026-12-07T00:00:00Z",
};

export const mockArticle: StoryResult = {
  ...mockCaseStudy,
  title: "Example article",
  slug: "mock-article",
  kind: "article",
  publishedAt: "2026-12-06T00:00:00Z",
  primaryAction: null,
  secondaryAction: null,
};

export const mockStories: StoryResult[] = [mockCaseStudy, mockExperiment, mockArticle];
