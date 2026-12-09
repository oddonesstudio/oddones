import type { PortableTextBlock } from "@portabletext/types";

export type RichTextImage = {
  _type: "image";
  _key: string;
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type RichTextCode = {
  _type: "code";
  _key: string;
  language?: string;
  filename?: string;
  code: string;
};

export type RichTextSheetEmbed = {
  _type: "sheetEmbed";
  _key: string;
  url: string;
  title: string;
  caption?: string;
};

export type RichText = (PortableTextBlock | RichTextImage | RichTextCode | RichTextSheetEmbed)[];
