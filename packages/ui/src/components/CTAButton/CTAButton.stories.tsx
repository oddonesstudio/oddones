import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CalendarIcon, ExternalLinkIcon } from "lucide-react";

import { AnimatedArrowDown, AnimatedArrowUpRight } from "#icons";

import { CTAButton } from "./CTAButton";

const meta = {
  title: "Components/CTAButton",
  component: CTAButton,
  tags: ["autodocs"],
  args: {
    label: "Button",
    variant: "primary",
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "secondary"],
    },
  },
  parameters: {
    controls: {
      exclude: ["leadingIcon", "trailingIcon", "kind", "href"],
    },
    docs: {
      description: {
        component:
          "An opinionated, text-based call to action built on the Button primitive. " +
          "Supports primary and secondary variants, optional decorative icons, native button actions, same-page anchors, internal navigation and external links.",
      },
    },
  },
} satisfies Meta<typeof CTAButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: {
    variant: "secondary",
  },
};

export const Disabled: Story = {
  args: {
    kind: "action",
    disabled: true,
  },
};

export const LeadingIcon: Story = {
  args: {
    leadingIcon: CalendarIcon,
  },
};

export const TrailingIcon: Story = {
  args: {
    trailingIcon: AnimatedArrowUpRight,
  },
};

export const Anchor: Story = {
  args: {
    kind: "anchor",
    href: "#section",
    label: "Explore more",
    trailingIcon: AnimatedArrowDown,
  },
};

export const InternalLink: Story = {
  args: {
    kind: "internal",
    href: "/about",
    label: "About us",
    trailingIcon: AnimatedArrowUpRight,
  },
};

export const ExternalLink: Story = {
  args: {
    kind: "external",
    href: "https://example.com",
    label: "Visit website",
    trailingIcon: ExternalLinkIcon,
  },
};

export const Overview: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div className="grid grid-cols-[auto_auto_auto] items-center justify-items-start gap-x-8 gap-y-4">
      {/* Column headings */}
      <div />
      <span className="body-sm">Primary</span>
      <span className="body-sm">Secondary</span>

      {/* Default */}
      <span className="body-sm text-muted-foreground">Default</span>
      <CTAButton label="Button" />
      <CTAButton label="Button" variant="secondary" />

      {/* Leading icon */}
      <span className="body-sm text-muted-foreground">Leading icon</span>
      <CTAButton label="Button" leadingIcon={CalendarIcon} />
      <CTAButton label="Button" variant="secondary" leadingIcon={CalendarIcon} />

      {/* Trailing icon */}
      <span className="body-sm text-muted-foreground">Trailing icon</span>
      <CTAButton label="Button" trailingIcon={AnimatedArrowUpRight} />
      <CTAButton label="Button" variant="secondary" trailingIcon={AnimatedArrowUpRight} />

      {/* Disabled */}
      <span className="body-sm text-muted-foreground">Disabled</span>
      <CTAButton label="Button" disabled />
      <CTAButton label="Button" variant="secondary" disabled />
    </div>
  ),
};
