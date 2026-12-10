import { defineQuery } from "next-sanity";

const STORY_SUMMARY_PROJECTION = `
  title,
  "slug": slug.current,
  kind,
  description,
  image,
  publishedAt,
  topics[]-> {
    title,
    "slug": slug.current
  }
`;

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0] {
    title,
    description,
    tagline,
    githubUrl,
    linkedinUrl,
    image
  }
`);

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "home" && _id == "home"][0] {
    hero,
    featuredStory-> {
      ${STORY_SUMMARY_PROJECTION},
    },
    hideFeaturedFromLatest,
    seo
  }
`);

export const STORIES_QUERY = defineQuery(`
  *[_type == "story"]
    | order(publishedAt desc) {
      ${STORY_SUMMARY_PROJECTION}
    }
`);

export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_type == "about" && _id == "about"][0] {
    hero,
    portrait,
    introduction,
    bio,
    seo
  }
`);

export const STORY_QUERY = defineQuery(`
  *[_type == "story" && slug.current == $slug][0] {
    ${STORY_SUMMARY_PROJECTION},
    primaryAction,
    secondaryAction,
    body,
    seo
  }
`);
