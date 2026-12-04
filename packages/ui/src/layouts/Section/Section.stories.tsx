import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Section } from "./Section";

const meta = {
  title: "Layout/Section",
  component: Section,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    docs: {
      description: {
        component: "Provides consistent vertical spacing.",
      },
    },
  },
} satisfies Meta<typeof Section>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Section className="bg-accent">
      <div className="flex min-h-48 items-center justify-center border border-dashed border-border bg-background">
        <span className="body-sm text-muted-foreground">Content</span>
      </div>
    </Section>
  ),
};
