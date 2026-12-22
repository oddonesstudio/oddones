import { defineField, defineType } from "sanity";

export const sectionNavigationSchema = defineType({
  name: "sectionNavigation",
  title: "Section navigation",
  description: "Include this section in the site navigation.",
  options: {
    collapsible: true,
  },
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: "The label displayed in the site navigation.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "anchor",
      title: "Anchor",
      type: "slug",
      description: "The unique anchor used to link to this section.",
      options: {
        source: (_document, { parent }) => (parent as { label?: string })?.label ?? "",
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
});
