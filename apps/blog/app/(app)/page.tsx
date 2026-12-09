import { AnimatedArrowDown, AnimatedArrowUpRight, Button, Container } from "@oddones/ui";
import { mockCaseStudy, mockStories } from "@/fixtures/stories";
import { isStoryKind } from "@/lib/stories";

import { FeaturedStoryCard, Hero, LatestStories } from "../components";

type HomePageProps = {
  searchParams: Promise<{
    kind?: string | string[];
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const { kind } = await searchParams;
  const activeFilter = isStoryKind(kind) ? kind : "all";

  const filteredStories =
    activeFilter === "all"
      ? mockStories
      : mockStories.filter((story) => story.kind === activeFilter);

  return (
    <main>
      <Hero
        title="An Odd Blog"
        description="Lorem ipsum dolor sit amet consectetur adipiscing elit. Incididunt distinctio eum dolore omnis deserunt fuga est tempore in."
        actions={
          <>
            <Button kind="anchor" href="#explore" trailingIcon={AnimatedArrowDown}>
              Explore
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

      <Container>
        <FeaturedStoryCard story={mockCaseStudy} />
      </Container>

      <LatestStories stories={filteredStories} activeFilter={activeFilter} />
    </main>
  );
}
