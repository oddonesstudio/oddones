import { Hero } from "@oddones/ui";

import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";

import { Biography } from "@/app/components/Biography";
import { Icon } from "@/app/icons";
import { createPageMetadata } from "@/lib/metadata";
import { getAboutPage, getSiteSettings } from "@/lib/sanity/data";
import { getOgImageUrl } from "@/lib/sanity/image";

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  const [about, inherited] = await Promise.all([getAboutPage(), parent]);

  if (!about) return {};

  const { seo, hero } = stegaClean(about);

  return createPageMetadata(
    {
      title: seo?.title ?? "About",
      description: seo?.description ?? hero.description,
      image: seo?.image?.asset ? getOgImageUrl(seo.image) : undefined,
    },
    inherited,
  );
}

export default async function AboutPage() {
  const [about, siteSettings] = await Promise.all([getAboutPage(), getSiteSettings()]);

  if (!about) notFound();

  const githubUrl = siteSettings?.githubUrl ? stegaClean(siteSettings.githubUrl) : undefined;

  const linkedinUrl = siteSettings?.linkedinUrl ? stegaClean(siteSettings.linkedinUrl) : undefined;
  return (
    <main>
      <Hero
        heading={about.hero.title}
        supportingText={about.hero.description}
        actions={
          (githubUrl || linkedinUrl) && (
            <div className="flex gap-4">
              {githubUrl && (
                <Link
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Odd Ones Studio on GitHub"
                >
                  <Icon name="github" />
                </Link>
              )}

              {linkedinUrl && (
                <Link
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <Icon name="linkedin" />
                </Link>
              )}
            </div>
          )
        }
        className="pb-0"
      />
      <Biography
        portrait={about.portrait}
        introduction={about.introduction}
        bio={about.bio}
        linkedinUrl={linkedinUrl}
      />
    </main>
  );
}
