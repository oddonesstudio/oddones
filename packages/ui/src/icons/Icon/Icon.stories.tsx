import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Calendar, Mail } from "lucide-react";
import { Icon, type IconComponents } from "./Icon";
import { IconBase, type IconProps } from "./IconBase";

function StarIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    </IconBase>
  );
}

function HeartIcon(props: IconProps) {
  return (
    <IconBase fill="currentColor" stroke="none" {...props}>
      <path d="M12 21 3.5 12.5a5.5 5.5 0 0 1 8.5-7 5.5 5.5 0 0 1 8.5 7L12 21Z" />
    </IconBase>
  );
}

const iconComponents = {
  calendar: Calendar,
  mail: Mail,
  star: StarIcon,
  heart: HeartIcon,
} satisfies IconComponents;

type IconName = keyof typeof iconComponents;

function ExampleIcon(props: IconProps & { name: IconName }) {
  return <Icon icons={iconComponents} {...props} />;
}

const meta = {
  title: "Foundations/Icons",
  component: ExampleIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A shared icon system supporting application-defined icon collections, custom SVGs and Lucide icons through a consistent API.",
      },
    },
  },
  args: {
    name: "star",
    size: 24,
  },
  argTypes: {
    name: {
      control: "select",
      options: Object.keys(iconComponents),
    },
    size: {
      control: "number",
    },
    strokeWidth: {
      control: "number",
    },
    color: {
      control: "color",
    },
  },
} satisfies Meta<typeof ExampleIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Collection: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div className="flex flex-wrap gap-8">
      {(Object.keys(iconComponents) as IconName[]).map((name) => (
        <div key={name} className="flex flex-col items-center gap-3">
          <ExampleIcon name={name} size={32} />
          <span className="body-sm text-muted-foreground">{name}</span>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div className="flex items-end gap-8">
      {[16, 24, 32, 48, 56].map((size) => (
        <div key={size} className="flex flex-col items-center gap-3">
          <ExampleIcon name="star" size={size} />
          <span className="body-sm text-muted-foreground">{size}px</span>
        </div>
      ))}
    </div>
  ),
};

export const Outlined: Story = {
  args: {
    name: "star",
    size: 48,
  },
};

export const Filled: Story = {
  args: {
    name: "heart",
    size: 48,
  },
};
