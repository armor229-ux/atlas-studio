import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3, IBM_Plex_Mono, Amiri, Noto_Sans_Arabic } from "next/font/google";
import Navbar from "@/components/Navbar";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap" });
const notoAr = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic-body", display: "swap" });

export const metadata: Metadata = {
  title: "Atlas Studio — Websites with presence",
  description:
    "Atlas Studio builds clean, fast websites for restaurants, shops, cafés, hotels, salons and more — in English, French and Arabic. Fès, Morocco.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${body.variable} ${mono.variable} ${amiri.variable} ${notoAr.variable}`}>
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <footer>
            <div className="wrap foot-grid">
              <div>
                <strong>Atlas Studio</strong>
                <p>Web design studio — Fès, Morocco.</p>
              </div>
              <div>
                <p>Phone — Number coming soon</p>
                <p>Email — Email coming soon</p>
              </div>
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
