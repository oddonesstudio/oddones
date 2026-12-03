import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./styles/globals.css";

export const metadata: Metadata = {
  title: "Odd Ones",
  description: "Stories, projects and experiments.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
