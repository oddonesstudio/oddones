import { Utensils } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

export const menuSchema = defineType({
  name: "menu",
  title: "Menu",
  type: "document",
  icon: Utensils,
  fields: [
    defineField({
      name: "menuItems",
      title: "Menu Items",
      type: "array",
      of: [defineArrayMember({ type: "menuItem" })],
      validation: (Rule) => Rule.required().min(3),
    }),
  ],
  preview: {
    prepare() {
      return { title: "Menu" };
    },
  },
});
