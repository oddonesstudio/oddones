import { defineField, defineType } from "sanity";

export const actionSchema = defineType({
  name: "action",
  title: "Action",
  type: "object",
  options: {
    collapsible: true,
  },
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required().max(40),
    }),
    defineField({
      name: "href",
      title: "URL",
      type: "url",
      validation: (Rule) =>
        Rule.required().uri({
          scheme: ["https", "http"],
        }),
    }),
  ],
});
