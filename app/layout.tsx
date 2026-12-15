import type { Metadata } from "next";
import { Fraunces, Archivo, IBM_Plex_Mono, Amiri, Noto_Sans_Arabic, Space_Grotesk, Inter, Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

/* ATLAS / MONOLITH — new identity from zero.
   Fraunces (display serif, optical sizes, italic) is the voice of the
   studio; Archivo is the workhorse for UI and body. Both bundled locally
   by next/font — no Google Fonts CDN at runtime. */
const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700", "900"],
  display: "swap",
});
const body = Archivo({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap" });
const notoAr = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic-body", display: "swap" });
/* Per-demo template fonts only (Bistrofeast / Furniro demos keep their own
   headings inside the demo pages); they are not the Atlas identity. */
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  title: "ATLAS STUDIO — Digital experiences, built with intent",
  description:
    "Atlas Studio is an independent digital studio in Fès, Morocco, designing and building complete premium websites for restaurants, cafés, hotels, shops and more — in English, French and Arabic.",
  themeColor: "#050505",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "ATLAS STUDIO — Digital experiences, built with intent",
    description:
      "Premium websites with their own identity, character and real tools that work: menus, carts, bookings and enquiries.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR", "ar_MA"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ATLAS STUDIO — Digital experiences, built with intent",
    description:
      "Premium websites with their own identity, character and real tools that work: menus, carts, bookings and enquiries.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${body.variable} ${mono.variable} ${amiri.variable} ${notoAr.variable} ${grotesk.variable} ${inter.variable} ${poppins.variable}`}>
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
