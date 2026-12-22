import { BookOpen } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";
import { altField } from "../fields";

export const storySchema = defineType({
  name: "story",
  title: "Story",
  type: "document",
  icon: BookOpen,
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "kind",
      title: "Story type",
      type: "string",
      options: {
        list: [
          { title: "Article", value: "article" },
          { title: "Case study", value: "caseStudy" },
          { title: "Experiment", value: "experiment" },
        ],
        layout: "radio",
      },
      initialValue: "article",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(240),
    }),
    defineField({
      name: "image",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      fields: [altField],
      validation: (Rule) => Rule.required().assetRequired(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publication date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "topics",
      title: "Topics",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "topic" }],
        }),
      ],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: "primaryAction",
      title: "Primary action",
      description: "Link to the live project or demo.",
      type: "action",
      hidden: ({ document }) => document?.kind !== "caseStudy" && document?.kind !== "experiment",
      validation: (Rule) =>
        Rule.custom((value, { document }) => {
          const requiresAction = document?.kind === "caseStudy" || document?.kind === "experiment";

          return requiresAction && !value ? "A primary action is required." : true;
        }),
    }),
    defineField({
      name: "secondaryAction",
      title: "Secondary action",
      description: "Optional link to source code or design files.",
      type: "action",
      hidden: ({ document }) => document?.kind !== "caseStudy" && document?.kind !== "experiment",
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "richText",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    select: {
      title: "title",
      kind: "kind",
      media: "image",
    },
    prepare({ title, kind, media }) {
      const labels: Record<string, string> = {
        article: "Article",
        caseStudy: "Case study",
        experiment: "Experiment",
      };

      return {
        title,
        subtitle: labels[kind] ?? "Story",
        media,
      };
    },
  },
});
