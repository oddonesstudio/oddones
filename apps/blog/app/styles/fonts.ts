import { Roboto } from "next/font/google";
import localFont from "next/font/local";

export const bristol = localFont({
  src: "./fonts/Bristol.otf",
  variable: "--font-family-heading",
  weight: "400",
  display: "swap",
});

export const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-family-body",
  display: "swap",
});
