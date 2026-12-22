import { GapVertical } from "lucide-react";
import { defineField, defineType } from "sanity";

export const dividerSchema = defineType({
  name: "divider",
  title: "Divider",
  type: "object",
  icon: GapVertical,
  fields: [
    defineField({
      name: "enabled",
      title: "Decorative divider",
      type: "boolean",
      description: "Adds a decorative break between sections. No configuration is required.",
      initialValue: true,
      readOnly: true,
    }),
  ],
  preview: {
    prepare() {
      return { title: "Divider" };
    },
  },
});
