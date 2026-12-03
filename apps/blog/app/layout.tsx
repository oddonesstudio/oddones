import type { Metadata } from "next";
import type { ReactNode } from "react";

import { bristol, roboto } from "./styles/fonts";
import "./styles/globals.css";

export const metadata: Metadata = {
  title: "Odd Ones",
  description: "Stories, projects and experiments.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={`${bristol.variable} ${roboto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
