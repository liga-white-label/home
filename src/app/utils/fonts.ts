// next/font requires literal options, so weights are repeated per font.
import { Barlow, Barlow_Condensed } from "next/font/google";

// Body font. Exposed as the --font-barlow CSS variable.
export const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow",
  display: "swap",
});

// Heading font. Exposed as the --font-barlow-condensed CSS variable.
export const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});
