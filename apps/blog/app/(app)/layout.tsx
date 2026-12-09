import { MotionConfig } from "motion/react";
import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { type ReactNode, Suspense } from "react";

import { SanityLive } from "@/lib/sanity/live";

import { SanityPreviewExit } from "../components/SanityPreviewExit";
import { Footer, Header } from "../layouts";
import { ThemeProvider } from "../providers/ThemeProvider";
import { bristol, roboto } from "../styles/fonts";

import "../styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Odd Ones",
  description: "Stories, projects and experiments.",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const draft = await draftMode();

  return (
    <html
      lang="en-GB"
      className={`${bristol.variable} ${roboto.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <Header />
            {children}
            <Footer />
            {draft.isEnabled && (
              <Suspense fallback={null}>
                <SanityPreviewExit />
              </Suspense>
            )}
          </MotionConfig>
        </ThemeProvider>

        <SanityLive />

        {draft.isEnabled && <VisualEditing />}
      </body>
    </html>
  );
}
