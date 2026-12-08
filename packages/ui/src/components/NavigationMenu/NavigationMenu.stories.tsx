import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { navItems } from "../../../.storybook/fixtures/navigation";
import { NavigationMenu } from "./NavigationMenu";

const meta = {
  title: "Components/NavigationMenu",
  component: NavigationMenu,
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    nextjs: {
      navigation: {
        pathname: "/item-3",
      },
    },
    docs: {
      description: {
        component:
          "Responsive navigation with desktop dropdown menus and a mobile sheet. " +
          "Supports standalone links, grouped links, optional descriptions and active page states.",
      },
    },
  },
  args: {
    items: navItems,
  },
} satisfies Meta<typeof NavigationMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
