import { defineQuery } from "next-sanity";

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "home" && _id == "home"][0] {
    hero,
    sections,
    seo
  }
`);

export const MENU_QUERY = defineQuery(`
  *[_type == "menu" && _id == "menu"][0] {
    menuItems
  }
`);
