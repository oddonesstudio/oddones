import { stegaClean } from "next-sanity";
import { type getHomePage, getMenuCarouselItems } from "@/lib/sanity/data";
import { urlFor } from "@/lib/sanity/image";

import { SectionActions } from "../actions/SectionActions";

import { Divider } from "./Divider";
import { MenuCarousel } from "./MenuCarousel";
import { TextImage } from "./TextImage";

type PageSectionsProps = {
  sections: NonNullable<Awaited<ReturnType<typeof getHomePage>>>["sections"];
};

export async function PageSections({ sections }: PageSectionsProps) {
  if (!sections?.length) return null;

  const hasMenuCarousel = sections.some((section) => section._type === "menuCarousel");

  const menuCarouselItems = hasMenuCarousel ? await getMenuCarouselItems() : [];

  return sections.map((section) => {
    switch (section._type) {
      case "divider":
        return <Divider key={section._key} />;
      case "menuCarousel":
        if (!menuCarouselItems.length) return null;

        return (
          <MenuCarousel
            key={section._key}
            id={stegaClean(section.navigation?.anchor?.current)}
            sectionHeader={
              section.sectionHeader && {
                eyebrow: section.sectionHeader.eyebrow || section.navigation?.label,
                heading: section.sectionHeader.heading,
                supportingText: section.sectionHeader.supportingText,
                actions:
                  section.sectionHeader.primaryAction || section.sectionHeader.secondaryAction ? (
                    <SectionActions
                      primaryAction={section.sectionHeader.primaryAction}
                      secondaryAction={section.sectionHeader.secondaryAction}
                    />
                  ) : undefined,
                alignment: stegaClean(section.sectionHeader.textAlignment),
              }
            }
            items={menuCarouselItems}
          />
        );
      case "textImage":
        if (!section.image?.asset?._ref) return null;

        return (
          <TextImage
            key={section._key}
            id={stegaClean(section.navigation?.anchor?.current)}
            eyebrow={section.eyebrow || section.navigation?.label}
            title={section.title}
            description={section.description}
            imageSrc={urlFor(section.image).width(1200).url()}
            imageAlt={section.image.alt ?? ""}
            imageAlignment={stegaClean(section.imageAlignment)}
            actions={
              section.primaryAction || section.secondaryAction ? (
                <SectionActions
                  primaryAction={section.primaryAction}
                  secondaryAction={section.secondaryAction}
                />
              ) : undefined
            }
          />
        );
      default:
        return null;
    }
  });
}
