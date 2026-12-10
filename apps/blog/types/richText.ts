import type { STORY_QUERY_RESULT } from "@/lib/sanity/sanity.types";

export type RichText = NonNullable<NonNullable<STORY_QUERY_RESULT>["body"]>;

export type RichTextImage = Extract<RichText[number], { _type: "image" }>;
