import { AnimatedArrowDown, AnimatedArrowUpRight, Button, Container } from "@oddones/ui";
import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";
import { createPageMetadata } from "@/lib/metadata";
import { getHomePage, getStories } from "@/lib/sanity/data";
import { getOgImageUrl } from "@/lib/sanity/image";
import { isStoryKind } from "@/lib/stories";
import { FeaturedStoryCard, Hero, LatestStories } from "../components";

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

  if (!home) notFound();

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
        title={home.hero.title}
        description={home.hero.description ?? undefined}
        actions={
          <>
            <Button kind="anchor" href="#latest-stories" trailingIcon={AnimatedArrowDown}>
              Latest stories
            </Button>

            <Button
              variant="secondary"
              kind="internal"
              href="/about"
              trailingIcon={AnimatedArrowUpRight}
            >
              Behind the blog
            </Button>
          </>
        }
      />

      {home.featuredStory && (
        <Container>
          <FeaturedStoryCard story={home.featuredStory} />
        </Container>
      )}

      <LatestStories stories={filteredStories} activeFilter={activeFilter} />
    </main>
  );
}
