import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ThemeProvider } from "next-themes";

import { navItems } from "../../../.storybook/fixtures/navigation";
import { Container } from "../Container";
import { Header } from "./Header";

const meta = {
  title: "Layout/Header",
  component: Header,
  tags: ["autodocs"],
  args: {
    logo: <span>LOGO</span>,
  },
  render: (args) => (
    <>
      <Header {...args} />

      <Container className="flex min-h-screen items-center justify-center">
        <span className="body-sm text-muted-foreground">Scroll to see sticky header behaviour</span>
      </Container>
    </>
  ),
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
          "content width and alignment. Composable with branding and navigation.",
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

export const Default: Story = {};

export const WithThemeToggle: Story = {
  args: {
    hasThemeToggle: true,
  },
};

export const WithNavItems: Story = {
  args: {
    navItems,
    hasThemeToggle: true,
  },
};
