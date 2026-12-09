import { ArrowUpRight } from "lucide-react";
import * as motion from "motion/react-client";
import Image from "next/image";
import Link from "next/link";
import { storyKindLabels } from "@/lib/stories";
import type { Story } from "@/types";

type FeaturedStoryCardProps = {
  story: Story;
};

export function FeaturedStoryCard({ story }: FeaturedStoryCardProps) {
  const { title, slug, description, kind, image } = story;

  return (
    <Link
      href={`/stories/${slug}`}
      className="group relative block aspect-4/5 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground lg:aspect-video"
    >
      <motion.div
        layoutId={`story-image-${slug}`}
        className="relative h-full overflow-hidden rounded-2xl bg-foreground/5 motion-safe:transition-zoom motion-safe:group-hover:scale-95 border"
      >
        <div className="absolute inset-0 overflow-hidden bg-foreground/5">
          <div className="absolute inset-0 motion-safe:transition-zoom motion-safe:group-hover:scale-125">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1440px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-white md:p-10 lg:p-16">
          <div className="body-sm tracking-wide flex flex-wrap gap-x-3 gap-y-1 uppercase">
            <span>Featured</span>
            <span>{storyKindLabels[kind]}</span>
          </div>

          <h2 className="heading-xl max-w-2xl text-balance">{title}</h2>

          {description && <p className="body-md max-w-xl text-pretty">{description}</p>}

          <div className="flex items-center gap-2">
            <p className="body-sm group-hover:underline">Read more</p>
            <ArrowUpRight size={14} />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
