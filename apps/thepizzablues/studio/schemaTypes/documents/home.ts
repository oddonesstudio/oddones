import { House } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

export const homeSchema = defineType({
  name: "home",
  title: "Home",
  type: "document",
  icon: House,
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "hero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "sections",
      title: "Sections",
      type: "array",
      of: [
        defineArrayMember({ type: "divider" }),
        defineArrayMember({ type: "menuCarousel" }),
        defineArrayMember({ type: "textImage" }),
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Home" };
    },
  },
});
