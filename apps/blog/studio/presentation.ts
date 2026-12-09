import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from "sanity/presentation";

export const resolve: PresentationPluginOptions["resolve"] = {
  mainDocuments: defineDocuments([
    {
      route: "/",
      type: "home",
    },
    {
      route: "/about",
      type: "about",
    },
    {
      route: "/stories/:slug",
      filter: '_type == "story" && slug.current == $slug',
    },
  ]),

  locations: {
    home: {
      locations: [{ title: "Home", href: "/" }],
    },

    about: {
      locations: [{ title: "About", href: "/about" }],
    },

    story: defineLocations({
      select: {
        title: "title",
        slug: "slug.current",
      },
      resolve: (doc) => ({
        locations: [
          ...(doc?.slug
            ? [
                {
                  title: doc.title || "Untitled story",
                  href: `/stories/${doc.slug}`,
                },
              ]
            : []),
          {
            title: "Home",
            href: "/",
          },
        ],
      }),
    }),

    siteSettings: {
      message: "This document contains global site settings.",
      tone: "positive",
    },

    topic: {
      message: "This document is used by stories.",
      tone: "positive",
    },
  },
};
