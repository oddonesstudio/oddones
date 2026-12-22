import { Image } from "lucide-react";
import { defineField, defineType } from "sanity";

import { altField } from "../fields";

export const textImageSchema = defineType({
  name: "textImage",
  title: "Text + Image",
  type: "object",
  icon: Image,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "layout", title: "Layout" },
    { name: "navigation", title: "Navigation" },
  ],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      group: "content",
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      group: "content",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      group: "content",
      fields: [altField],
      validation: (Rule) => Rule.required().assetRequired(),
    }),
    defineField({
      name: "primaryAction",
      title: "Primary action",
      type: "action",
      group: "content",
    }),
    defineField({
      name: "secondaryAction",
      title: "Secondary action",
      type: "action",
      group: "content",
    }),
    defineField({
      name: "imageAlignment",
      title: "Image Alignment",
      type: "string",
      initialValue: "left",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Right", value: "right" },
        ],
        layout: "radio",
      },
      group: "layout",
    }),
    defineField({
      name: "navigation",
      title: "Section navigation (optional)",
      type: "sectionNavigation",
      group: "navigation",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
    },
    prepare({ title, media }) {
      return {
        title: "Text + Image",
        subtitle: title || "Untitled section",
        media: media?.asset ? media : Image,
      };
    },
  },
});
