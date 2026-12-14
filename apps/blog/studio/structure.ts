import {
  BookOpen,
  FileText,
  FlaskConical,
  Folder,
  House,
  LayoutTemplate,
  Settings,
  Tag,
  UserRound,
} from "lucide-react";
import type { StructureResolver } from "sanity/structure";

const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-10-21";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Pages")
        .icon(LayoutTemplate)
        .child(
          S.list()
            .title("Pages")
            .items([
              S.listItem()
                .title("Home")
                .icon(House)
                .child(S.document().schemaType("home").documentId("home")),
              S.listItem()
                .title("About")
                .icon(UserRound)
                .child(S.document().schemaType("about").documentId("about")),
            ]),
        ),

      S.listItem()
        .title("Editorial")
        .icon(Folder)
        .child(
          S.list()
            .title("Editorial")
            .items([
              S.documentTypeListItem("story").title("All stories").icon(BookOpen),

              S.divider(),

              S.listItem()
                .title("Case studies")
                .icon(BookOpen)
                .child(
                  S.documentTypeList("story")
                    .title("Case studies")
                    .apiVersion(apiVersion)
                    .filter('_type == "story" && kind == "caseStudy"')
                    .initialValueTemplates([S.initialValueTemplateItem("story-caseStudy")])
                    .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
                ),
              S.listItem()
                .title("Experiments")
                .icon(FlaskConical)
                .child(
                  S.documentTypeList("story")
                    .title("Experiments")
                    .apiVersion(apiVersion)
                    .filter('_type == "story" && kind == "experiment"')
                    .initialValueTemplates([S.initialValueTemplateItem("story-experiment")])
                    .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
                ),
              S.listItem()
                .title("Articles")
                .icon(FileText)
                .child(
                  S.documentTypeList("story")
                    .title("Articles")
                    .apiVersion(apiVersion)
                    .filter('_type == "story" && kind == "article"')
                    .initialValueTemplates([S.initialValueTemplateItem("story-article")])
                    .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
                ),

              S.divider(),

              S.documentTypeListItem("topic").title("Topics").icon(Tag),
            ]),
        ),

      S.divider(),

      S.listItem()
        .title("Site settings")
        .icon(Settings)
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
    ]);
