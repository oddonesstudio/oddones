import { MotionConfig } from "motion/react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Footer, Header } from "./layouts";
import { ThemeProvider } from "./providers/ThemeProvider";
import { bristol, roboto } from "./styles/fonts";

import "./styles/globals.css";

export const metadata: Metadata = {
  title: "Odd Ones",
  description: "Stories, projects and experiments.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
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
          </MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}
