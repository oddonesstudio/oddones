import { MotionConfig } from "motion/react";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { Suspense } from "react";

import { BookingDialog, Footer, Header, SanityPreviewExit } from "@/app/components";
import { roboto, staatliches } from "@/app/styles/fonts";
import { getNavigationLinks } from "@/lib/sanity/data";
import { SanityLive } from "@/lib/sanity/live";

import "@/app/styles/globals.css";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isEnabled: isDraftMode } = await draftMode();
  const navigationLinks = await getNavigationLinks();

  return (
    <html
      lang="en-GB"
      className={`${staatliches.variable} ${roboto.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body>
        <MotionConfig reducedMotion="user">
          <Header />
          {children}
          <Footer navItems={navigationLinks} />
          <BookingDialog />
          {isDraftMode && (
            <Suspense fallback={null}>
              <SanityPreviewExit />
            </Suspense>
          )}
        </MotionConfig>
        <SanityLive />
        {isDraftMode && <VisualEditing />}
      </body>
    </html>
  );
}
