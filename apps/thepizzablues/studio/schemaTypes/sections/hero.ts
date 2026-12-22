import { defineField, defineType } from "sanity";

export const heroSchema = defineType({
  name: "hero",
  title: "Hero",
  type: "object",
  groups: [{ name: "actions", title: "Actions" }],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      description: "Overrides navigation label if enabled.",
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(240),
    }),
    defineField({
      name: "primaryAction",
      title: "Primary action",
      type: "action",
      group: "actions",
    }),
    defineField({
      name: "secondaryAction",
      title: "Secondary action",
      type: "action",
      group: "actions",
    }),
    defineField({
      name: "featureMenu",
      title: "Feature menu",
      description:
        "Display a carousel of menu items beneath the introductory content. Items are managed in Menu.",
      type: "boolean",
      initialValue: false,
      options: {
        layout: "checkbox",
      },
    }),
    defineField({
      name: "navigation",
      title: "Navigation",
      type: "sectionNavigation",
      description: "Include this section in the site navigation.",
    }),
  ],
});
