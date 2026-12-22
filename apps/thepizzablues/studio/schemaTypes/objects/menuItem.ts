import { defineField, defineType } from "sanity";

export const menuItemSchema = defineType({
  name: "menuItem",
  type: "object",
  title: "Menu Item",
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Pizza Name",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "dietaryTag",
      title: "Dietary Tag",
      description: "Optionally highlight a dietary preference.",
      type: "string",
      initialValue: "none",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Vegetarian (V)", value: "V" },
          { title: "Vegan (VG)", value: "VG" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "description",
      type: "text",
      title: "Ingredients / Description",
      rows: 2,
    }),
    defineField({
      name: "image",
      type: "image",
      title: "Pizza Cutout / Photo",
      options: { hotspot: true },
      validation: (Rule) => Rule.required().assetRequired(),
    }),
  ],
});
