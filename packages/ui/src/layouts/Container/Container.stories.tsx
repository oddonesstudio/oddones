import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Container } from "./Container";

const meta = {
  title: "Layouts/Container",
  component: Container,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Centres content within a maximum width and provides consistent, fluid horizontal gutters.",
      },
    },
  },
} satisfies Meta<typeof Container>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Container className="border-x border-dashed border-border bg-accent">
      <div className="flex min-h-48 items-center justify-center border border-dashed border-border bg-background">
        <span className="body-sm text-muted-foreground">Content</span>
      </div>
    </Container>
  ),
};
