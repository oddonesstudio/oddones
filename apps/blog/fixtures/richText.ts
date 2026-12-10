import type { RichText } from "@/types";

export const mockRichText: RichText = [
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
      {
        _type: "span",
        _key: "formatting-span-4",
        text: " and ",
        marks: [],
      },
      {
        _type: "span",
        _key: "formatting-span-5",
        text: "inline code",
        marks: ["code"],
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
    asset: {
      _type: "reference",
      _ref: "image-48011fdf861ddacb0f76d264c48fb4121f1f83ed-1200x630-jpg",
    },
    alt: "Placeholder image",
    caption: "An example editorial image.",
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
];
