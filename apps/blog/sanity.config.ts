"use client";

import { codeInput } from "@sanity/code-input";
import { visionTool } from "@sanity/vision";
import { BookOpen, FileText, FlaskConical } from "lucide-react";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { resolve } from "./studio/presentation";
import { schemaTypes, singletonTypes } from "./studio/schemaTypes";
import { structure } from "./studio/structure";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

if (!projectId) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
}

const singletons = new Set<string>(singletonTypes);

const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "Odd Ones",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    presentationTool({
      previewUrl: {
        initial: "/",
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
      resolve,
    }),
    visionTool(),
    codeInput(),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter(
        (template) => !singletons.has(template.schemaType) && template.id !== "story",
      ),
      {
        id: "story-caseStudy",
        title: "Case study",
        schemaType: "story",
        icon: BookOpen,
        value: { kind: "caseStudy" },
      },
      {
        id: "story-experiment",
        title: "Experiment",
        schemaType: "story",
        icon: FlaskConical,
        value: { kind: "experiment" },
      },
      {
        id: "story-article",
        title: "Article",
        schemaType: "story",
        icon: FileText,
        value: { kind: "article" },
      },
    ],
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletons.has(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
  },
});
