import { House, Utensils } from "lucide-react";
import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Home")
        .icon(House)
        .child(S.document().schemaType("home").documentId("home")),

      S.listItem()
        .title("Menu")
        .icon(Utensils)
        .child(S.document().schemaType("menu").documentId("menu")),
    ]);
