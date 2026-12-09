import { Badge, Button, Container } from "@oddones/ui";
import { ExternalLink } from "lucide-react";
import * as motion from "motion/react-client";
import Image from "next/image";
import { formatDate } from "@/lib/formatDate";
import { getBrandIcon } from "@/lib/getBrandIcon";
import { storyKindLabels } from "@/lib/stories";
import type { Story } from "@/types";

type StoryHeroProps = {
  story: Story;
};

export const StoryHero = ({ story }: StoryHeroProps) => {
  const {
    kind,
    title,
    description,
    slug,
    image,
    publishedAt,
    topics,
    primaryAction,
    secondaryAction,
  } = story;

  const SecondaryIcon = secondaryAction ? getBrandIcon(secondaryAction.href) : undefined;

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
        {topics.length > 0 && (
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
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1440px) 1200px, 100vw"
          className="object-cover"
        />
      </motion.div>
      {(primaryAction || secondaryAction) && (
        <div className="flex flex-wrap justify-center gap-4">
          {primaryAction && (
            <Button kind="external" href={primaryAction.href} trailingIcon={ExternalLink}>
              {primaryAction.label}
            </Button>
          )}
          {secondaryAction && (
            <Button
              kind="external"
              variant="secondary"
              href={secondaryAction.href}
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
