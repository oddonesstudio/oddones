import { defineField, defineType } from "sanity";

export const sectionHeaderSchema = defineType({
  name: "sectionHeader",
  title: "Section header",
  type: "object",
  groups: [
    { name: "actions", title: "Actions" },
    { name: "layout", title: "Layout" },
  ],
  options: {
    collapsible: true,
  },
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      description: "Overrides navigation label if enabled.",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "supportingText",
      title: "Supporting Text",
      type: "text",
      rows: 3,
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
      name: "textAlignment",
      title: "Text Alignment",
      type: "string",
      initialValue: "center",
      group: "layout",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Center", value: "center" },
        ],
        layout: "radio",
      },
    }),
  ],
});
