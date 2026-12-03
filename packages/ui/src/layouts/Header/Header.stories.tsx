import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ThemeProvider } from "next-themes";

import { ThemeToggle } from "#components/ThemeToggle";
import { Container } from "../Container";
import { Header } from "./Header";

const meta = {
  title: "Layout/Header",
  component: Header,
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
    layout: "fullscreen",
    themeProvider: "custom",
    controls: { disable: true },
    docs: {
      description: {
        component:
          "A sticky header with consistent horizontal gutters, " +
          "content width and alignment. Composable with branding, " +
          "navigation and application-specific actions.",
      },
      story: {
        height: "400px",
        inline: false,
      },
    },
  },
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <>
      <Header className="border-b border-border">
        <span className="heading-lg">Logo</span>
        <ThemeToggle />
      </Header>

      <Container className="flex min-h-screen items-center justify-center">
        <span className="body-sm text-muted-foreground">Scroll to see sticky header behaviour</span>
      </Container>
    </>
  ),
};
