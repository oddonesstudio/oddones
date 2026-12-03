import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  ExternalLink as ExternalLinkIcon,
  Sun,
} from "lucide-react";

import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Button",
    variant: "primary",
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "secondary"],
    },
    children: {
      control: "text",
      if: { arg: "size", neq: "icon" },
    },
    "aria-label": {
      control: "text",
      if: { arg: "size", eq: "icon" },
    },
  },
  parameters: {
    controls: {
      exclude: ["leadingIcon", "trailingIcon", "size", "kind", "href", "target", "rel"],
    },
  },
} satisfies Meta<typeof Button>;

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
    leadingIcon: Calendar,
  },
};

export const TrailingIcon: Story = {
  args: {
    trailingIcon: ArrowUpRight,
  },
};

export const Anchor: Story = {
  args: {
    kind: "anchor",
    href: "#section",
    trailingIcon: ArrowDown,
  },
};

export const InternalLink: Story = {
  args: {
    kind: "internal",
    href: "/about",
    trailingIcon: ArrowUpRight,
  },
};

export const ExternalLink: Story = {
  args: {
    kind: "external",
    href: "https://example.com",
    target: "_blank",
    rel: "noopener noreferrer",
    trailingIcon: ExternalLinkIcon,
  },
};

export const IconButton: Story = {
  args: {
    kind: "action",
    size: "icon",
    children: undefined,
    leadingIcon: Sun,
    "aria-label": "Change theme",
  },
};

export const Variants: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div className="grid grid-cols-[auto_auto_auto] items-center justify-items-start gap-x-8 gap-y-4">
      {/* Column headings */}
      <div />
      <span className="body-sm font-medium">Primary</span>
      <span className="body-sm font-medium">Secondary</span>

      {/* Default */}
      <span className="body-sm text-muted-foreground">Default</span>
      <Button>Button</Button>
      <Button variant="secondary">Button</Button>

      {/* Leading icon */}
      <span className="body-sm text-muted-foreground">Leading icon</span>
      <Button leadingIcon={Calendar}>Button</Button>
      <Button variant="secondary" leadingIcon={Calendar}>
        Button
      </Button>

      {/* Trailing icon */}
      <span className="body-sm text-muted-foreground">Trailing icon</span>
      <Button trailingIcon={ArrowUpRight}>Button</Button>
      <Button variant="secondary" trailingIcon={ArrowUpRight}>
        Button
      </Button>

      {/* Disabled */}
      <span className="body-sm text-muted-foreground">Disabled</span>
      <Button disabled>Button</Button>
      <Button variant="secondary" disabled>
        Button
      </Button>

      {/* Icon */}
      <span className="body-sm text-muted-foreground">Icon</span>
      <Button size="icon" leadingIcon={Sun} aria-label="Change theme" />
      <Button variant="secondary" size="icon" leadingIcon={Sun} aria-label="Change theme" />

      {/* Icon disabled */}
      <span className="body-sm text-muted-foreground">Icon disabled</span>
      <Button size="icon" leadingIcon={Sun} aria-label="Change theme" disabled />
      <Button
        variant="secondary"
        size="icon"
        leadingIcon={Sun}
        aria-label="Change theme"
        disabled
      />
    </div>
  ),
};
