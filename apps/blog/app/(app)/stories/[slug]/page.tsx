import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";

import { RelatedStories, StoryBody, StoryHero, UpNext } from "@/app/components";
import { createPageMetadata } from "@/lib/metadata";
import { getStories, getStory } from "@/lib/sanity/data";
import { getOgImageUrl } from "@/lib/sanity/image";
import { getNextStory, getRelatedStories } from "@/lib/stories";

export async function generateMetadata(
  { params }: StoryPageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;

  const [story, inherited] = await Promise.all([getStory(slug), parent]);

  if (!story) return {};

  const { seo, title, description, image, publishedAt } = stegaClean(story);

  const metaImage = seo?.image?.asset?._ref ? seo.image : image;

  return createPageMetadata(
    {
      title: seo?.title ?? title,
      description: seo?.description ?? description,
      image: metaImage?.asset?._ref ? getOgImageUrl(metaImage) : undefined,
      publishedAt,
    },
    inherited,
  );
}

type StoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;

  const [story, stories] = await Promise.all([getStory(slug), getStories()]);

  if (!story) {
    notFound();
  }

  const relatedStories = getRelatedStories(story, stories);
  const nextStory = getNextStory(story, stories);

  return (
    <main>
      <article className="flex flex-col gap-12 py-section lg:gap-16">
        <StoryHero story={story} />
        <StoryBody body={story.body} />
      </article>

      <RelatedStories stories={relatedStories} />
      <UpNext story={nextStory} />
    </main>
  );
}
