import { MotionConfig } from "motion/react";
import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { type ReactNode, Suspense } from "react";

import { getSiteSettings } from "@/lib/sanity/data";
import { getOgImageUrl } from "@/lib/sanity/image";
import { SanityLive } from "@/lib/sanity/live";

import { SanityPreviewExit } from "../components/SanityPreviewExit";
import { Footer, Header } from "../layouts";
import { ThemeProvider } from "../providers/ThemeProvider";
import { bristol, roboto } from "../styles/fonts";

import "../styles/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const siteSettings = await getSiteSettings();

  const title = siteSettings?.title ?? "Odd Ones Studio";
  const description = siteSettings?.description ?? undefined;

  const image = siteSettings?.image?.asset ? getOgImageUrl(siteSettings.image) : undefined;

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: {
      default: title,
      template: `%s | ${title}`,
    },
    description,
    openGraph: {
      type: "website",
      siteName: title,
      title,
      description,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [siteSettings, { isEnabled: isDraftMode }] = await Promise.all([
    getSiteSettings(),
    draftMode(),
  ]);

  return (
    <html
      lang="en-GB"
      className={`${bristol.variable} ${roboto.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <Header />
            {children}
            <Footer
              title={siteSettings?.title ?? "Odd Ones Studio"}
              tagline={siteSettings?.tagline ?? null}
            />
            {isDraftMode && (
              <Suspense fallback={null}>
                <SanityPreviewExit />
              </Suspense>
            )}
          </MotionConfig>
        </ThemeProvider>

        <SanityLive />

        {isDraftMode && <VisualEditing />}
      </body>
    </html>
  );
}
