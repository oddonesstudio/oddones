import "server-only";

import type { NavigationLink } from "@oddones/ui";

import { stegaClean } from "next-sanity";
import { cache } from "react";

import type { MediaCarouselItem } from "@/app/components/media";

import { urlFor } from "./image";
import { sanityFetch } from "./live";
import { HOME_PAGE_QUERY, MENU_QUERY } from "./queries";

export const getHomePage = cache(async () => {
  const { data } = await sanityFetch({
    query: HOME_PAGE_QUERY,
  });

  return data;
});

export const getMenu = cache(async () => {
  const { data } = await sanityFetch({
    query: MENU_QUERY,
  });

  return data;
});

export const getMenuCarouselItems = cache(async (): Promise<MediaCarouselItem[]> => {
  const menu = await getMenu();

  return (menu?.menuItems ?? []).flatMap((item) => {
    if (!item.title || !item.image?.asset?._ref) return [];

    const dietaryTag = stegaClean(item.dietaryTag);

    return [
      {
        id: item._key,
        imageSrc: urlFor(item.image).width(1200).url(),
        imageAlt: stegaClean(item.title),
        caption: {
          title: item.title,
          badge: dietaryTag === "V" || dietaryTag === "VG" ? dietaryTag : undefined,
          description: item.description,
        },
      },
    ];
  });
});

export const getNavigationLinks = cache(async (): Promise<NavigationLink[]> => {
  const home = await getHomePage();

  if (!home) return [];

  const sections = [home.hero, ...(home.sections ?? [])];

  return sections.flatMap((section) => {
    if (!section || !("navigation" in section)) return [];

    const navigation = section.navigation;
    const anchor = stegaClean(navigation?.anchor?.current);

    if (!navigation?.label || !anchor) return [];

    return [
      {
        label: navigation.label,
        href: `#${anchor}`,
      },
    ];
  });
});
