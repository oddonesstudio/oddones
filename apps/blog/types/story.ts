import type { StegaBranded } from "next-sanity";

import type { STORIES_QUERY_RESULT, STORY_QUERY_RESULT } from "@/lib/sanity/sanity.types";

export type StorySummaryResult = STORIES_QUERY_RESULT[number];

export type StoryResult = NonNullable<STORY_QUERY_RESULT>;

export type StorySummary = StegaBranded<StorySummaryResult>;

export type Story = StegaBranded<StoryResult>;

export type StoryKind = StorySummaryResult["kind"];
