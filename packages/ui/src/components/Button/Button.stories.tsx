import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  ExternalLink as ExternalLinkIcon,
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
  },
  parameters: {
    controls: {
        exclude: ["leadingIcon", "trailingIcon"],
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

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
      </div>

      <div className="flex items-center gap-4">
        <Button trailingIcon={ArrowUpRight}>
          Primary
        </Button>
        <Button
          variant="secondary"
          trailingIcon={ArrowUpRight}
        >
          Secondary
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <Button disabled>Primary</Button>
        <Button variant="secondary" disabled>
          Secondary
        </Button>
      </div>
    </div>
  ),
};