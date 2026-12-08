import localFont from "next/font/local";
import { Manrope } from "next/font/google";

// Production display face: Recoleta Bold (licensed; file supplied by the owner).
export const displayFont = localFont({
  src: "../assets/fonts/RecoletaBasic-Bold.woff2",
  weight: "700",
  style: "normal",
  display: "swap",
  variable: "--font-display",
  fallback: ["Georgia", "serif"],
});

export const bodyFont = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});
