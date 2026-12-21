import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { CTAButton } from "#components";

import {
  AnimatedArrowDown,
  AnimatedArrowLeft,
  AnimatedArrowRight,
  AnimatedArrowUp,
  AnimatedArrowUpRight,
} from "./AnimatedArrowIcon";

const meta = {
  title: "Icons/AnimatedArrowIcon",
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component: "A collection of animated Lucide arrows that respond to CTAButton hover states.",
      },
    },
  },
  decorators: [
    (Story, { parameters }) => {
      return (
        <CTAButton
          label="Hover me"
          leadingIcon={parameters.iconPosition === "leading" ? Story : undefined}
          trailingIcon={parameters.iconPosition !== "leading" ? Story : undefined}
        />
      );
    },
  ],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const UpRight: Story = {
  render: () => <AnimatedArrowUpRight />,
};

export const Down: Story = {
  render: () => <AnimatedArrowDown />,
};

export const Right: Story = {
  render: () => <AnimatedArrowRight />,
};

export const Up: Story = {
  render: () => <AnimatedArrowUp />,
};

export const Left: Story = {
  render: () => <AnimatedArrowLeft />,
  parameters: {
    iconPosition: "leading",
  },
};
