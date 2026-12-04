import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "../../components/Button";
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
        component: "A collection of animated Lucide arrows that respond to Button hover states.",
      },
    },
  },
  decorators: [
    (Story, { parameters }) => {
      if (parameters.iconOnly) {
        return <Button size="icon" leadingIcon={Story} aria-label="Animated arrow" />;
      }

      return (
        <Button
          leadingIcon={parameters.iconPosition === "leading" ? Story : undefined}
          trailingIcon={parameters.iconPosition !== "leading" ? Story : undefined}
        >
          Hover me
        </Button>
      );
    },
  ],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const IconOnly: Story = {
  render: () => <AnimatedArrowUpRight />,
  parameters: {
    iconOnly: true,
  },
};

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
