import { AnimatedArrowUpRight, Button, Container, LinkedInIcon, Section } from "@oddones/ui";

import Image from "next/image";
import type { StegaBranded } from "next-sanity";
import { urlFor } from "@/lib/sanity/image";
import type { ABOUT_PAGE_QUERY_RESULT } from "@/lib/sanity/sanity.types";

type BiographyProps = Pick<
  StegaBranded<NonNullable<ABOUT_PAGE_QUERY_RESULT>>,
  "portrait" | "introduction" | "bio"
> & {
  linkedinUrl?: string;
};

export const Biography = ({ portrait, introduction, bio }: BiographyProps) => {
  const imageUrl = portrait.asset
    ? urlFor(portrait).width(768).height(1024).url()
    : "/images/og_image.jpg";

  return (
    <Section className="pt-0">
      <Container>
        <div className="mx-auto flex max-w-prose flex-col items-center gap-10 lg:gap-12 text-center">
          <div className="relative aspect-3/4 w-full max-w-sm overflow-hidden">
            <Image
              src={imageUrl}
              alt=""
              fill
              sizes="(min-width: 640px) 384px, 100vw"
              className="object-cover border"
            />
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="heading-lg">{introduction}</h2>
            <div className="body-md whitespace-pre-line text-muted-foreground">{bio}</div>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Button kind="internal" href="/" trailingIcon={AnimatedArrowUpRight}>
              Explore the blog
            </Button>
            <Button
              variant="secondary"
              kind="external"
              href="https://www.linkedin.com/in/sophwillis/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              leadingIcon={LinkedInIcon}
            >
              Connect on LinkedIn
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};
