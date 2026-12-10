import { AnimatedArrowUpRight } from "@oddones/ui";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { type InferComponents, stegaClean } from "next-sanity";

import { getHeadingId } from "@/lib/richText";
import type { RichText } from "@/types";

import { CodeBlock } from "./blocks/CodeBlock";
import { ImageBlock } from "./blocks/ImageBlock";
import { SheetEmbed } from "./blocks/SheetEmbed";

export const components: InferComponents<RichText> = {
  block: {
    h2: ({ children, value }) => (
      <h2
        id={value._key ? getHeadingId(value._key) : undefined}
        className="heading-xl mt-6 first:mt-0 scroll-mt-28"
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => <h3 className="heading-lg mt-4 first:mt-0">{children}</h3>,
    normal: ({ children }) => <p className="body-md text-muted-foreground">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-border pl-6 italic body-md text-muted-foreground">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
    code: ({ children }) => (
      <code className="rounded border border-border bg-accent px-1.5 py-0.5 font-mono text-sm">
        {children}
      </code>
    ),
    em: ({ children }) => <em>{children}</em>,
    link: ({ children, value }) => {
      const href = stegaClean(value?.href);

      if (typeof href !== "string") {
        return <>{children}</>;
      }

      const external = /^https?:\/\//i.test(href);
      const internal = href.startsWith("/") && !href.startsWith("//");
      const anchor = href.startsWith("#");

      if (!external && !internal && !anchor) {
        return <>{children}</>;
      }

      return (
        <Link
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="group/button font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
        >
          {children}
          <span className="ml-1 inline-flex align-middle">
            {external ? (
              <ExternalLink size="1em" aria-hidden />
            ) : (
              <AnimatedArrowUpRight size="1em" />
            )}
          </span>{" "}
        </Link>
      );
    },
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-2 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-2 pl-6">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="pl-1 body-md marker:text-foreground text-muted-foreground">{children}</li>
    ),
    number: ({ children }) => (
      <li className="pl-1 body-md marker:text-foreground text-muted-foreground">{children}</li>
    ),
  },
  types: {
    image: ({ value }) => <ImageBlock image={value} />,

    code: ({ value }) =>
      value.code ? (
        <CodeBlock
          code={stegaClean(value.code)}
          language={stegaClean(value.language)}
          filename={value.filename}
        />
      ) : null,

    sheetEmbed: ({ value }) => (
      <SheetEmbed url={stegaClean(value.url)} title={value.title} caption={value.caption} />
    ),
  },
};
