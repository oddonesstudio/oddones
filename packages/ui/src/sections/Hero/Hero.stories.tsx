import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { CTAButton } from "#components";
import { AnimatedArrowDown, AnimatedArrowUpRight } from "#icons";

import { Hero } from "./Hero";

const meta = {
  title: "Sections/Hero",
  component: Hero,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "A little introduction",
    supportingText:
      "An introductory section for content-driven pages, with space for a short description and optional calls to action.",
  },
  argTypes: {
    actions: {
      control: false,
    },
  },
} satisfies Meta<typeof Hero>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithEyebrow: Story = {
  args: {
    eyebrow: "An independent studio",
  },
};

export const WithActions: Story = {
  args: {
    ...WithEyebrow.args,
    actions: (
      <>
        <CTAButton
          kind="anchor"
          href="#content"
          label="Explore our work"
          trailingIcon={AnimatedArrowDown}
        />
        <CTAButton
          kind="internal"
          href="/about"
          label="About us"
          variant="secondary"
          trailingIcon={AnimatedArrowUpRight}
        />
      </>
    ),
  },
};

export const WithFeaturedContent: Story = {
  args: {
    ...WithActions.args,
    featuredContent: (
      <div className="bg-accent aspect-video flex items-center justify-center border border-dashed">
        <span className="body-sm text-muted-foreground">Featured content</span>
      </div>
    ),
  },
};
