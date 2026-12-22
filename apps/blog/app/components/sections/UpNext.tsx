import { AnimatedArrowUpRight, Container, Section } from "@oddones/ui";

import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { stegaClean } from "next-sanity";

import { urlFor } from "@/lib/sanity/image";
import type { StorySummary } from "@/types";

type UpNextProps = {
  story?: StorySummary;
};

export function UpNext({ story }: UpNextProps) {
  const href = story ? `/stories/${stegaClean(story.slug)}` : "/#latest-stories";
  const title = story?.title ?? "Latest stories";
  const label = story ? "Up next" : "Keep exploring";

  const imageUrl = story
    ? story.image?.asset?._ref
      ? urlFor(story.image).width(1600).height(900).url()
      : "/images/og_image.jpg"
    : undefined;

  return (
    <Section className="py-0!">
      <Link
        href={href}
        className={cn(
          "group/button relative block overflow-hidden border-t py-section focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground text-white",
          !story && "bg-black text-white",
        )}
      >
        {imageUrl && (
          <>
            <Image
              src={imageUrl}
              alt=""
              fill
              sizes="100vw"
              className="object-cover motion-safe:transition-zoom motion-safe:group-hover/button:scale-105"
            />
            <div className="absolute inset-0 bg-black/60" />
          </>
        )}

        <Container className="relative flex items-center justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="body-sm uppercase">{label}</span>
            <h2 className="heading-xl">{title}</h2>
          </div>

          <AnimatedArrowUpRight size={32} className="lg:[&>svg]:size-12" />
        </Container>
      </Link>
    </Section>
  );
}
