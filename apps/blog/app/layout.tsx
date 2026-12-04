import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Header } from "./layouts/Header/Header";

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
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
