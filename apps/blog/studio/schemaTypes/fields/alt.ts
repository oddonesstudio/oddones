import { defineField } from "sanity";

export const altField = defineField({
  name: "alt",
  title: "Alt text",
  type: "string",
  hidden: ({ parent }) => !parent?.asset,
  validation: (Rule) =>
    Rule.custom((value, { parent }) => {
      const image = parent as { asset?: { _ref?: string } };

      return image?.asset?._ref && !value?.trim() ? "Alt text is required." : true;
    }),
});
