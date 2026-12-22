import { defineField, defineType } from "sanity";

export const actionSchema = defineType({
  name: "action",
  title: "Action",
  type: "object",
  options: {
    collapsible: true,
    collapsed: true,
  },
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required().max(40),
    }),
    defineField({
      name: "kind",
      title: "Action type",
      type: "string",
      options: {
        list: [
          { title: "External link", value: "external" },
          { title: "Section anchor", value: "anchor" },
          { title: "Booking enquiry", value: "booking" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "href",
      title: "URL",
      type: "url",
      hidden: ({ parent }) => parent?.kind !== "external",
      validation: (Rule) =>
        Rule.custom((value, { parent }) => {
          const action = parent as { kind?: string };

          if (action.kind !== "external") return true;

          if (!value) return "A URL is required";

          return /^https?:\/\/[^\s]+$/i.test(value) ? true : "Enter a valid HTTP or HTTPS URL";
        }),
    }),
    defineField({
      name: "anchor",
      title: "Section anchor",
      type: "slug",
      description: "The anchor of the section to navigate to.",
      hidden: ({ parent }) => parent?.kind !== "anchor",
      validation: (Rule) =>
        Rule.custom((value, { parent }) => {
          const action = parent as { kind?: string };

          return action.kind !== "anchor" || value?.current ? true : "A section anchor is required";
        }),
    }),
  ],
  preview: {
    select: {
      title: "label",
      subtitle: "kind",
    },
  },
});
