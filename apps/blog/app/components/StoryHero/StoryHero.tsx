import { Badge, Button, Container } from "@oddones/ui";

import { ExternalLink } from "lucide-react";
import * as motion from "motion/react-client";
import Image from "next/image";
import { stegaClean } from "next-sanity";

import { formatDate } from "@/lib/formatDate";
import { getBrandIcon } from "@/lib/getBrandIcon";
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

  const imageUrl = image.asset
    ? urlFor(image).width(1600).height(900).url()
    : "/images/og_image.jpg";

  const primaryHref =
    kind !== "article" && primaryAction ? stegaClean(primaryAction.href) : undefined;

  const secondaryHref =
    kind !== "article" && secondaryAction ? stegaClean(secondaryAction.href) : undefined;

  const SecondaryIcon = secondaryHref ? getBrandIcon(secondaryHref) : undefined;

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
        layoutId={`story-image-${slug}`}
        className="relative aspect-4/5 w-full overflow-hidden lg:aspect-video rounded-2xl border"
      >
        <Image
          src={imageUrl}
          alt={image.asset ? (image.alt ?? "") : ""}
          fill
          sizes="(min-width: 1440px) 1200px, 100vw"
          className="object-cover"
          loading="eager"
        />
      </motion.div>
      {(primaryHref || secondaryHref) && (
        <div className="flex flex-wrap justify-center gap-4">
          {primaryAction && primaryHref && (
            <Button kind="external" href={primaryHref} trailingIcon={ExternalLink}>
              {primaryAction.label}
            </Button>
          )}

          {secondaryAction && secondaryHref && (
            <Button
              kind="external"
              variant="secondary"
              href={secondaryHref}
              leadingIcon={SecondaryIcon}
              trailingIcon={SecondaryIcon ? undefined : ExternalLink}
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </Container>
  );
};
