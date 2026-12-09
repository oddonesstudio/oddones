import { defineField, defineType } from "sanity";

export const linkSchema = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({
      name: "href",
      title: "URL",
      type: "url",
      description: "An external URL, internal path or page anchor.",
      validation: (Rule) =>
        Rule.required().uri({
          scheme: ["https", "http"],
          allowRelative: true,
        }),
    }),
  ],
});
