import { defineDocuments, type PresentationPluginOptions } from "sanity/presentation";

export const resolve: PresentationPluginOptions["resolve"] = {
  mainDocuments: defineDocuments([
    {
      route: "/",
      type: "home",
    },
  ]),
  locations: {
    home: {
      locations: [{ title: "Home", href: "/" }],
    },
  },
};
