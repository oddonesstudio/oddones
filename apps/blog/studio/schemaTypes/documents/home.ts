import { House } from "lucide-react";
import { defineField, defineType } from "sanity";

export const homeSchema = defineType({
  name: "home",
  title: "Home",
  type: "document",
  icon: House,
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "hero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "featuredStory",
      title: "Featured story",
      type: "reference",
      to: [{ type: "story" }],
    }),
    defineField({
      name: "hideFeaturedFromLatest",
      title: "Hide featured story from latest stories",
      description:
        "Exclude the featured story from the All stories view. It will still appear when filtering by story type.",
      type: "boolean",
      initialValue: true,
      hidden: ({ document }) => !document?.featuredStory,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Home" };
    },
  },
});
