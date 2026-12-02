import { defineMain } from "@storybook/nextjs-vite/node";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

/**
 * Resolve package paths within the monorepo.
 */
function getAbsolutePath(value: string) {
  return dirname(
    fileURLToPath(import.meta.resolve(`${value}/package.json`))
  );
}

export default defineMain({
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    getAbsolutePath("@storybook/addon-vitest"),
    getAbsolutePath("@storybook/addon-a11y"),
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-themes"),
  ],
  framework: getAbsolutePath("@storybook/nextjs-vite"),
  viteFinal: async (config) => {
    config.plugins = [
      ...(config.plugins ?? []),
      tailwindcss(),
    ];

    return config;
  },
});
