import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ThemeProvider } from "next-themes";

import { ThemeToggle } from "./ThemeToggle";

const meta = {
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
        storageKey="storybook-theme"
      >
        <Story />
      </ThemeProvider>
    ),
  ],
  parameters: {
    themeProvider: "custom",
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Theme selection between light, dark and system preferences. " +
          "This component manages its own preview theme independently " +
          "of the Storybook theme toolbar.",
      },
    },
  },
} satisfies Meta<typeof ThemeToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
