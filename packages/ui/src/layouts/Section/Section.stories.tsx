import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CTAButton } from "#components";
import { AnimatedArrowDown, AnimatedArrowUpRight } from "#icons";

import { Section } from "./Section";
import { SectionHeader, type SectionHeaderProps } from "./SectionHeader";

const meta = {
  title: "Layouts/Section",
  component: Section,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Provides consistent vertical spacing and an optional header slot with constrained content width.",
      },
    },
  },
  render: (args) => (
    <Section {...args}>
      <div
        id="content"
        className="flex min-h-48 items-center justify-center border border-dashed border-border bg-accent"
      >
        <span className="body-sm text-muted-foreground">Content</span>
      </div>
    </Section>
  ),
} satisfies Meta<typeof Section>;

export default meta;

type Story = StoryObj<typeof meta>;

const headerProps = {
  eyebrow: "Eyebrow or navigation label",
  heading: "Section heading",
  supportingText: "Supporting text introducing the section content.",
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
} satisfies SectionHeaderProps;

export const Default: Story = {};

export const WithHeader: Story = {
  args: {
    header: <SectionHeader {...headerProps} />,
  },
};

export const WithCenteredHeader: Story = {
  args: {
    header: <SectionHeader {...headerProps} alignment="center" />,
  },
};
