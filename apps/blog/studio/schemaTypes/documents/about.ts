import { UserRound } from "lucide-react";
import { defineField, defineType } from "sanity";
import { altField } from "../fields";

export const aboutSchema = defineType({
  name: "about",
  title: "About",
  type: "document",
  icon: UserRound,
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "hero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "portrait",
      title: "Portrait",
      type: "image",
      options: { hotspot: true },
      fields: [altField],
      validation: (Rule) => Rule.required().assetRequired(),
    }),
    defineField({
      name: "introduction",
      title: "Introduction",
      type: "string",
      description: "The heading displayed above the biography.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "bio",
      title: "Biography",
      type: "text",
      rows: 10,
      description: "Separate paragraphs with a blank line.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "About" };
    },
  },
});
