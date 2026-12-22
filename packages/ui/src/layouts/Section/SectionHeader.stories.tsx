import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { AnimatedArrowDown, AnimatedArrowUpRight } from "#icons";

import { CTAButton } from "../../components/CTAButton";
import { SectionHeader } from "./SectionHeader";

const meta = {
  title: "Layouts/Section/SectionHeader",
  component: SectionHeader,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Provides consistent introductory typography and alignment for page sections, with an optional eyebrow, supporting text and actions. The semantic heading level can be configured independently of its visual appearance.",
      },
    },
  },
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
} satisfies Meta<typeof SectionHeader>;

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

export const Centered: Story = {
  args: {
    ...WithActions.args,
    alignment: "center",
  },
};
