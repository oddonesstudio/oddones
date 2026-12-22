import Image from "next/image";
import Link from "next/link";
import { stegaClean } from "next-sanity";

import { urlFor } from "@/lib/sanity/image";
import { storyKindLabels } from "@/lib/stories";
import type { StorySummary } from "@/types";

type StoryCardProps = {
  story: StorySummary;
};

export const StoryCard = ({ story }: StoryCardProps) => {
  const { title, slug, image, topics } = story;
  const kind = stegaClean(story.kind);

  const imageUrl = image.asset
    ? urlFor(image).width(800).height(800).url()
    : "/images/og_image.jpg";

  return (
    <Link
      className="group flex flex-col gap-4 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
      href={`/stories/${slug}`}
    >
      <div className="overflow-hidden rounded-2xl bg-foreground/5 border">
        <div className="relative aspect-square overflow-hidden motion-safe:transition-zoom motion-safe:group-hover:scale-125">
          <Image
            src={imageUrl}
            alt={image.asset ? (image.alt ?? "") : ""}
            fill
            sizes="(min-width: 1440px) 384px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="body-sm tracking-wide uppercase text-muted-foreground">
          {storyKindLabels[kind]}
        </span>
        <h3 className="body-md font-medium">{title}</h3>
        {topics && topics.length > 0 && (
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {topics.map((topic) => (
              <span className="body-sm text-muted-foreground" key={topic.slug}>
                {topic.title}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};
