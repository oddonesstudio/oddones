import { homeSchema, menuSchema } from "./documents";
import {
  actionSchema,
  menuItemSchema,
  sectionHeaderSchema,
  sectionNavigationSchema,
  seoSchema,
} from "./objects";
import { dividerSchema, heroSchema, menuCarouselSchema, textImageSchema } from "./sections";

export const schemaTypes = [
  homeSchema,
  menuItemSchema,
  menuCarouselSchema,
  menuSchema,
  actionSchema,
  sectionHeaderSchema,
  sectionNavigationSchema,
  seoSchema,
  dividerSchema,
  heroSchema,
  textImageSchema,
];

export const singletonTypes = ["home", "menu"] as const;
