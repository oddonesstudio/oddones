import { GalleryHorizontal } from "lucide-react";
import { defineField, defineType } from "sanity";

export const menuCarouselSchema = defineType({
  name: "menuCarousel",
  title: "Menu Carousel",
  description: "Displays the items managed in Menu.",
  type: "object",
  icon: GalleryHorizontal,
  groups: [{ name: "navigation", title: "Navigation" }],
  fields: [
    defineField({
      name: "sectionHeader",
      title: "Section header",
      type: "sectionHeader",
      description: "Add a heading and supporting text above the carousel.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "navigation",
      title: "Section navigation",
      type: "sectionNavigation",
      group: "navigation",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Menu Carousel" };
    },
  },
});
