import { Container } from "@oddones/ui";
import { getHeadings } from "@/lib/richText";
import type { Story } from "@/types";

import { RichText } from "../RichText";
import { TableOfContents } from "../TableOfContents";

type StoryBodyProps = {
  body: Story["body"];
};

export function StoryBody({ body }: StoryBodyProps) {
  const headings = getHeadings(body);

  if (!body.length) return null;

  if (!headings.length) {
    return (
      <Container>
        <RichText value={body} className="mx-auto max-w-prose" />
      </Container>
    );
  }

  return (
    <Container className="grid gap-12 lg:grid-cols-3">
      <aside className="hidden self-start lg:sticky lg:top-28 lg:block">
        <TableOfContents headings={headings} />
      </aside>

      <RichText value={body} className="min-w-0 lg:col-span-2" />
    </Container>
  );
}
