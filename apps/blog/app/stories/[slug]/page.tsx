import { notFound } from "next/navigation";
import { RelatedStories, StoryBody, StoryHero, UpNext } from "@/app/components";
import { mockStories } from "@/fixtures/stories";
import { getNextStory, getRelatedStories } from "@/lib/stories";

type StoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;

  const story = mockStories.find((story) => story.slug === slug);

  if (!story) {
    notFound();
  }

  const relatedStories = getRelatedStories(story, mockStories);
  const nextStory = getNextStory(story, mockStories);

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
