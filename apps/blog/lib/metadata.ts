import type { Metadata, ResolvingMetadata } from "next";

type PageMetadataOptions = {
  title: string;
  description?: string;
  image?: string;
  publishedAt?: string;
  isRootPage?: boolean;
};

export function createPageMetadata(
  { title, description, image, publishedAt, isRootPage = false }: PageMetadataOptions,
  inherited: Awaited<ResolvingMetadata>,
): Metadata {
  const siteName = inherited.openGraph?.siteName;

  const fullTitle = siteName ? `${title} | ${siteName}` : title;

  const metaDescription = description ?? inherited.description ?? undefined;

  const images = image ? [image] : inherited.openGraph?.images;

  return {
    title: isRootPage ? fullTitle : title,
    description: metaDescription,
    openGraph: {
      ...inherited.openGraph,
      type: publishedAt ? "article" : "website",
      title: fullTitle,
      description: metaDescription,
      images,
      ...(publishedAt && { publishedTime: publishedAt }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images,
    },
  };
}
