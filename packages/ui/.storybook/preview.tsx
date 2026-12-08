import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonThemes, { withThemeByClassName } from "@storybook/addon-themes";
import { definePreview } from "@storybook/nextjs-vite";

import "./storybook.css";

const themeDecorator = withThemeByClassName({
  themes: {
    light: "light",
    dark: "dark",
  },
  defaultTheme: "light",
});

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  decorators: [
    (Story, context) => {
      if (context.parameters.themeProvider === "custom") {
        return <Story />;
      }

      return themeDecorator(Story, context);
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "centered",
    nextjs: {
      appDirectory: true,
    },
  },
});
