import { aboutSchema, homeSchema, siteSettingsSchema, storySchema, topicSchema } from "./documents";
import {
  actionSchema,
  heroSchema,
  linkSchema,
  richTextSchema,
  seoSchema,
  sheetEmbedSchema,
} from "./objects";

export const schemaTypes = [
  aboutSchema,
  homeSchema,
  siteSettingsSchema,
  storySchema,
  topicSchema,
  actionSchema,
  heroSchema,
  linkSchema,
  richTextSchema,
  seoSchema,
  sheetEmbedSchema,
];

export const singletonTypes = ["home", "about", "siteSettings"] as const;
