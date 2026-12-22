import "server-only";

import { cache } from "react";

import { sanityFetch } from "./live";
import {
  ABOUT_PAGE_QUERY,
  HOME_PAGE_QUERY,
  SITE_SETTINGS_QUERY,
  STORIES_QUERY,
  STORY_QUERY,
} from "./queries";

export const getSiteSettings = cache(async () => {
  const { data } = await sanityFetch({
    query: SITE_SETTINGS_QUERY,
  });

  return data;
});

export const getHomePage = cache(async () => {
  const { data } = await sanityFetch({
    query: HOME_PAGE_QUERY,
  });

  return data;
});

export const getStories = cache(async () => {
  const { data } = await sanityFetch({
    query: STORIES_QUERY,
  });

  return data;
});

export const getAboutPage = cache(async () => {
  const { data } = await sanityFetch({
    query: ABOUT_PAGE_QUERY,
  });

  return data;
});

export const getStory = cache(async (slug: string) => {
  const { data } = await sanityFetch({
    query: STORY_QUERY,
    params: { slug },
  });

  return data;
});
