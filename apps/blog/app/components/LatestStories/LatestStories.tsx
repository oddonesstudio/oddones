import { Container, Section } from "@oddones/ui";
import type { StoryFilter } from "@/lib/stories";
import type { StorySummary } from "@/types";
import { StoryFilters } from "../StoryFilters";
import { StoryGrid } from "../StoryGrid";

type LatestStoriesProps = {
  stories: StorySummary[];
  activeFilter: StoryFilter;
};

export function LatestStories({ stories, activeFilter }: LatestStoriesProps) {
  return (
    <Section id="latest-stories">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="heading-lg uppercase">Latest stories</h2>
          <StoryFilters activeFilter={activeFilter} />
        </div>
        <StoryGrid stories={stories} />
      </Container>
    </Section>
  );
}
