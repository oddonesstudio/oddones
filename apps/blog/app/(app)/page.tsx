import {
  AnimatedArrowDown,
  AnimatedArrowUpRight,
  Container,
  CTAButton,
  Hero,
  Section,
} from "@oddones/ui";
import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";

import { FeaturedStoryCard, LatestStories } from "@/app/components";
import { createPageMetadata } from "@/lib/metadata";
import { getHomePage, getStories } from "@/lib/sanity/data";
import { getOgImageUrl } from "@/lib/sanity/image";
import { isStoryKind } from "@/lib/stories";

export async function generateMetadata(
  _: HomePageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const [home, inherited] = await Promise.all([getHomePage(), parent]);

  if (!home) return {};

  const { seo } = stegaClean(home);

  return createPageMetadata(
    {
      title: seo?.title ?? "Blog",
      description: seo?.description,
      image: seo?.image?.asset ? getOgImageUrl(seo.image) : undefined,
      isRootPage: true,
    },
    inherited,
  );
}

type HomePageProps = {
  searchParams: Promise<{
    kind?: string | string[];
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const [home, stories, { kind }] = await Promise.all([getHomePage(), getStories(), searchParams]);

  if (!home?.hero) notFound();

  const activeFilter = isStoryKind(kind) ? kind : "all";

  const filteredStories = stories.filter((story) => {
    if (activeFilter === "all") {
      return !home.hideFeaturedFromLatest || story.slug !== home.featuredStory?.slug;
    }

    return stegaClean(story.kind) === activeFilter;
  });

  return (
    <main>
      <Hero
        heading={home.hero.title}
        supportingText={home.hero.description ?? undefined}
        actions={
          <>
            <CTAButton
              label="Latest stories"
              kind="anchor"
              href="#latest-stories"
              trailingIcon={AnimatedArrowDown}
            />
            <CTAButton
              label="Behind the blog"
              variant="secondary"
              kind="internal"
              href="/about"
              trailingIcon={AnimatedArrowUpRight}
            />
          </>
        }
        className="pb-0"
      />

      {home.featuredStory && (
        <Section className="pb-0">
          <Container>
            <FeaturedStoryCard story={home.featuredStory} />
          </Container>
        </Section>
      )}

      <LatestStories stories={filteredStories} activeFilter={activeFilter} />
    </main>
  );
}
