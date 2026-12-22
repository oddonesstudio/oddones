import { Badge, Container, CTAButton } from "@oddones/ui";

import { ExternalLinkIcon } from "lucide-react";
import * as motion from "motion/react-client";
import Image from "next/image";
import { stegaClean } from "next-sanity";

import { formatDate } from "@/lib/formatDate";
import { urlFor } from "@/lib/sanity/image";
import { storyKindLabels } from "@/lib/stories";
import type { Story } from "@/types";

type StoryHeroProps = {
  story: Story;
};

export const StoryHero = ({ story }: StoryHeroProps) => {
  const { title, description, slug, image, topics, primaryAction, secondaryAction } = story;

  const kind = stegaClean(story.kind);
  const publishedAt = stegaClean(story.publishedAt);

  const imageUrl = image?.asset?._ref
    ? urlFor(image).width(1600).height(900).url()
    : "/images/og_image.jpg";

  const primaryHref =
    kind !== "article" && primaryAction ? stegaClean(primaryAction.href) : undefined;

  const secondaryHref =
    kind !== "article" && secondaryAction ? stegaClean(secondaryAction.href) : undefined;

  return (
    <Container className="flex flex-col gap-10 lg:gap-16">
      <div className="mx-auto flex max-w-prose flex-col items-center gap-6 text-center">
        <div className="body-sm flex flex-wrap items-center gap-x-3 gap-y-1 uppercase tracking-wide">
          <span>{storyKindLabels[kind]}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
        </div>
        <h1 className="display text-balance">{title}</h1>
        <p className="body-lg text-muted-foreground text-pretty">{description}</p>
        {topics && topics.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {topics.map((topic) => (
              <Badge variant="outline" key={topic.slug}>
                {topic.title}
              </Badge>
            ))}
          </div>
        )}
      </div>
      <motion.div
        layoutId={`story-image-${stegaClean(slug)}`}
        className="relative aspect-4/5 w-full overflow-hidden lg:aspect-video rounded-2xl border"
      >
        <Image
          src={imageUrl}
          alt={image?.asset?._ref ? (image.alt ?? "") : ""}
          fill
          sizes="(min-width: 1440px) 1200px, 100vw"
          className="object-cover"
          loading="eager"
        />
      </motion.div>
      {(primaryHref || secondaryHref) && (
        <div className="flex flex-wrap justify-center gap-4">
          {primaryAction && primaryHref && (
            <CTAButton
              label={primaryAction.label}
              kind="external"
              href={primaryHref}
              trailingIcon={ExternalLinkIcon}
            />
          )}

          {secondaryAction && secondaryHref && (
            <CTAButton
              label={secondaryAction.label}
              kind="external"
              variant="secondary"
              href={secondaryHref}
              trailingIcon={ExternalLinkIcon}
            />
          )}
        </div>
      )}
    </Container>
  );
};
