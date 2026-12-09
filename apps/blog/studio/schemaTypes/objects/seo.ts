import { defineField, defineType } from "sanity";

export const seoSchema = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  options: {
    collapsible: true,
    collapsed: true,
  },
  fields: [
    defineField({
      name: "title",
      title: "Meta title",
      type: "string",
      description: "Overrides the default page title.",
      validation: (Rule) => Rule.max(60).warning(),
    }),
    defineField({
      name: "description",
      title: "Meta description",
      type: "text",
      rows: 3,
      description: "Overrides the default page description.",
      validation: (Rule) => Rule.max(160).warning(),
    }),
    defineField({
      name: "image",
      title: "Social sharing image",
      type: "image",
      description: "Optional override for the default sharing image.",
      options: {
        hotspot: true,
      },
    }),
  ],
});
