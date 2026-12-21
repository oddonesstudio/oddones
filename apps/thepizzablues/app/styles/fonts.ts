import { Roboto, Staatliches } from "next/font/google";

export const staatliches = Staatliches({
  subsets: ["latin"],
  variable: "--font-family-heading",
  weight: "400",
  display: "swap",
});

export const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-family-body",
  display: "swap",
});
