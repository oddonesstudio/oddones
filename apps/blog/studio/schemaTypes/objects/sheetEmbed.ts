import { Table2 } from "lucide-react";
import { defineField, defineType } from "sanity";

export const sheetEmbedSchema = defineType({
  name: "sheetEmbed",
  title: "Google Sheet",
  type: "object",
  icon: Table2,
  fields: [
    defineField({
      name: "url",
      title: "Embed URL",
      type: "url",
      description: "The URL of a Google Sheet published to the web.",
      validation: (Rule) =>
        Rule.required()
          .uri({ scheme: ["https"] })
          .custom((value) => {
            if (!value) return true;

            try {
              const url = new URL(value);

              return (
                (url.hostname === "docs.google.com" &&
                  url.pathname.startsWith("/spreadsheets/") &&
                  url.pathname.endsWith("/pubhtml")) ||
                "Enter a published Google Sheet URL."
              );
            } catch {
              return "Enter a valid URL.";
            }
          }),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "An accessible title describing the embedded spreadsheet.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),
  ],
  preview: {
    select: {
      title: "title",
    },
    prepare({ title }) {
      return {
        title: title || "Google Sheet",
        subtitle: "Spreadsheet embed",
      };
    },
  },
});
