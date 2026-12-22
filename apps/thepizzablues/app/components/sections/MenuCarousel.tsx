import { Container, Section, SectionHeader, type SectionHeaderProps } from "@oddones/ui";

import { MediaCarousel, type MediaCarouselItem } from "../media";

type MenuCarouselProps = {
  id?: string;
  sectionHeader?: SectionHeaderProps;
  items: MediaCarouselItem[];
};

export const MenuCarousel = ({ id, sectionHeader, items }: MenuCarouselProps) => {
  return (
    <Section id={id} header={sectionHeader && <SectionHeader {...sectionHeader} />}>
      <Container>
        <MediaCarousel items={items} />
      </Container>
    </Section>
  );
};
