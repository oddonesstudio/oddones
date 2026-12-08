import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { navItems } from "../../../.storybook/fixtures/navigation";
import { Footer } from "./Footer";

const meta = {
  title: "Layout/Footer",
  component: Footer,
  tags: ["autodocs"],
  args: {
    logo: "LOGO",
    tagline: "Stories, projects and experiments.",
    copyright: "© 2026 Odd Ones. All rights reserved.",
    navItems,
  },
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    docs: {
      description: {
        component:
          "A responsive footer with optional branding, " +
          "grouped navigation and copyright information.",
      },
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutNavigation: Story = {
  args: {
    navItems: [],
  },
};

export const WithoutBranding: Story = {
  args: {
    logo: undefined,
    tagline: undefined,
  },
};

export const CopyrightOnly: Story = {
  args: {
    logo: undefined,
    tagline: undefined,
    navItems: [],
  },
};
