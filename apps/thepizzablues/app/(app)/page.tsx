import { Hero } from "@oddones/ui";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";

import { MediaCarousel, PageSections, SectionActions } from "@/app/components";
import { getHomePage, getMenuCarouselItems } from "@/lib/sanity/data";
import { getOgImageUrl } from "@/lib/sanity/image";

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomePage();
  const seo = home?.seo;

  const title = stegaClean(seo?.title) || "The Pizza Blues";
  const description =
    stegaClean(seo?.description) ||
    "A content-driven landing page and interactive booking enquiry demo.";

  const image = seo?.image?.asset?._ref ? getOgImageUrl(seo.image) : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: image ? [image] : undefined,
    },
  };
}

export default async function HomePage() {
  const home = await getHomePage();

  if (!home?.hero) return notFound();

  const menuCarouselItems = home.hero.featureMenu ? await getMenuCarouselItems() : [];

  return (
    <main className="overflow-x-hidden">
      <Hero
        id={stegaClean(home.hero.navigation?.anchor?.current)}
        eyebrow={home.hero.eyebrow || home.hero.navigation?.label}
        heading={home.hero.title}
        supportingText={home.hero.description}
        actions={
          home.hero.primaryAction || home.hero.secondaryAction ? (
            <SectionActions
              primaryAction={home.hero.primaryAction}
              secondaryAction={home.hero.secondaryAction}
            />
          ) : undefined
        }
        featuredContent={
          menuCarouselItems.length > 0 ? <MediaCarousel items={menuCarouselItems} /> : undefined
        }
      />
      <PageSections sections={home.sections} />
    </main>
  );
}
