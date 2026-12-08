import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3, IBM_Plex_Mono, Amiri, Noto_Sans_Arabic, Space_Grotesk, Inter, Poppins, Marcellus, Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap" });
const notoAr = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic-body", display: "swap" });
/* Bistrofeast (Dar Zellij): the template's own fonts — Space Grotesk
   headings + Inter body, self-hosted by the template itself. */
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
/* Furniro (Zina): the template's own font — Poppins, self-hosted by the
   template itself (Google Fonts). */
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });
/* 3D preview home: Marcellus headings + Manrope body, bundled locally
   by next/font (no Google Fonts CDN at runtime). */
const marcellus = Marcellus({ subsets: ["latin"], weight: ["400"], variable: "--font-marcellus", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "Atlas Studio — Websites with presence",
  description:
    "Atlas Studio builds clean, fast websites for restaurants, shops, cafés, hotels, salons and more — in English, French and Arabic. Fès, Morocco.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${body.variable} ${mono.variable} ${amiri.variable} ${notoAr.variable} ${grotesk.variable} ${inter.variable} ${poppins.variable} ${marcellus.variable} ${manrope.variable}`}>
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
