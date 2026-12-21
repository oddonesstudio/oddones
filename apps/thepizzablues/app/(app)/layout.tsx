import { MotionConfig } from "motion/react";

import { BookingDialog } from "@/app/components/BookingDialog";
import { Footer, Header } from "@/app/layouts";
import { roboto, staatliches } from "@/app/styles/fonts";

import { footerNavItems } from "@/fixtures/navigation";

import "@/app/styles/globals.css";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
          <Footer navItems={footerNavItems} />
          <BookingDialog />
        </MotionConfig>
      </body>
    </html>
  );
}
