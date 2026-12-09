import type { Story } from "@/types";

export const mockCaseStudy: Story = {
  title: "Title goes here",
  slug: "mock-case-study",
  kind: "caseStudy",
  description: "Description goes here.",
  image: {
    src: "/images/og_image.jpg",
    alt: "Placeholder image",
  },
  publishedAt: "2026-12-08T00:00:00Z",
  topics: [
    {
      title: "Topic 1",
      slug: "topic-1",
    },
    {
      title: "Topic 2",
      slug: "topic-2",
    },
  ],
  body: [
    {
      _type: "block",
      _key: "heading-1",
      style: "h2",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "heading-span-1",
          text: "Heading H2",
          marks: [],
        },
      ],
    },
    {
      _type: "block",
      _key: "formatting-1",
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "formatting-span-1",
          text: "Bold text",
          marks: ["strong"],
        },
        {
          _type: "span",
          _key: "formatting-span-2",
          text: " and ",
          marks: [],
        },
        {
          _type: "span",
          _key: "formatting-span-3",
          text: "italic text",
          marks: ["em"],
        },
      ],
    },
    {
      _type: "block",
      _key: "link-1",
      style: "normal",
      markDefs: [
        {
          _type: "link",
          _key: "link-mark-1",
          href: "https://example.com",
        },
      ],
      children: [
        {
          _type: "span",
          _key: "link-span-1",
          text: "Example external link",
          marks: ["link-mark-1"],
        },
      ],
    },
    {
      _type: "block",
      _key: "link-2",
      style: "normal",
      markDefs: [
        {
          _type: "link",
          _key: "link-mark-2",
          href: "/",
        },
      ],
      children: [
        {
          _type: "span",
          _key: "link-span-2",
          text: "Example internal link",
          marks: ["link-mark-2"],
        },
      ],
    },
    {
      _type: "block",
      _key: "list-1",
      style: "normal",
      listItem: "bullet",
      level: 1,
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "list-span-1",
          text: "Bullet list item",
          marks: [],
        },
      ],
    },
    {
      _type: "block",
      _key: "list-2",
      style: "normal",
      listItem: "bullet",
      level: 1,
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "list-span-2",
          text: "Bullet list item",
          marks: [],
        },
      ],
    },
    {
      _type: "block",
      _key: "list-3",
      style: "normal",
      listItem: "number",
      level: 1,
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "list-span-3",
          text: "Numbered list item",
          marks: [],
        },
      ],
    },
    {
      _type: "block",
      _key: "list-4",
      style: "normal",
      listItem: "number",
      level: 1,
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "list-span-4",
          text: "Numbered list item",
          marks: [],
        },
      ],
    },
    {
      _type: "block",
      _key: "heading-2",
      style: "h3",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "heading-span-2",
          text: "Heading H3",
          marks: [],
        },
      ],
    },
    {
      _type: "block",
      _key: "quote-1",
      style: "blockquote",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "quote-span-1",
          text: "An example blockquote.",
          marks: [],
        },
      ],
    },
    {
      _type: "image",
      _key: "image-1",
      src: "/images/og_image.jpg",
      alt: "Placeholder image",
      caption: "An example editorial image.",
      width: 1200,
      height: 630,
    },
    {
      _type: "block",
      _key: "heading-3",
      style: "h2",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "heading-span-3",
          text: "Another Heading H2",
          marks: [],
        },
      ],
    },
    {
      _type: "block",
      _key: "paragraph-1",
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "paragraph-span-1",
          text: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Eligendi dolorem id sed officia excepturi id fugiat omnis et repellendus consequatur eos. Dolore quo et anim sit sunt omnis aute.",
          marks: [],
        },
      ],
    },
    {
      _type: "code",
      _key: "code-1",
      language: "tsx",
      filename: "RichText.tsx",
      code: `export function RichText({ value }: RichTextProps) {
  return <PortableText value={value} />;
}`,
    },
    {
      _type: "sheetEmbed",
      _key: "sheet-1",
      url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSke0BtiJd4cudN46eZMCVDOne3hkIumZuPaRmCyz2OrD5t6mFlVlBylxopUm6GF5fpTegBzOHTX8Eo/pubhtml",
      title: "Booking enquiries",
      caption: "A live Google Sheet embed.",
    },
  ],
  primaryAction: {
    label: "View demo",
    href: "https://example.com",
  },
  secondaryAction: {
    label: "View source",
    href: "https://github.com/example",
  },
};

export const mockExperiment: Story = {
  ...mockCaseStudy,
  title: "Example experiment",
  slug: "mock-experiment",
  kind: "experiment",
  publishedAt: "2026-12-07T00:00:00Z",
};

export const mockArticle: Story = {
  ...mockCaseStudy,
  title: "Example article",
  slug: "mock-article",
  kind: "article",
  publishedAt: "2026-12-06T00:00:00Z",
  primaryAction: undefined,
  secondaryAction: undefined,
};

export const mockStories: Story[] = [mockCaseStudy, mockExperiment, mockArticle];
