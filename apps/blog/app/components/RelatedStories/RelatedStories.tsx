import { Container, Section } from "@oddones/ui";
import type { StorySummary } from "@/types";
import { StoryGrid } from "../StoryGrid";

type RelatedStoriesProps = {
  stories: StorySummary[];
};

export const RelatedStories = ({ stories }: RelatedStoriesProps) => {
  if (!stories.length) return null;

  return (
    <Section className="pt-0">
      <Container className="flex flex-col gap-6">
        <h2 className="heading-lg uppercase">Related Stories</h2>
        <StoryGrid stories={stories} />
      </Container>
    </Section>
  );
};
