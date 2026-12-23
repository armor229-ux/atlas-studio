import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Fraunces, Archivo, IBM_Plex_Mono, Amiri, Noto_Sans_Arabic, Space_Grotesk, Inter, Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

/* ATLAS type system: Archivo grotesque for huge tight headlines and
   body EN/FR; Fraunces italic serif for accent words inside headlines;
   Noto Sans Arabic bold for Arabic headlines/body with Amiri italic
   accents. All OFL-licensed, bundled locally by next/font. */
const serif = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  weight: ["400", "600"],
  display: "swap",
});
const body = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap", preload: false });
const notoAr = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic-body", display: "swap" });
/* Per-demo template fonts only (Bistrofeast / Furniro demos keep their own
   headings inside the demo pages); they are not the Atlas identity. */
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-grotesk", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap", preload: false });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#050b1e" };

export const metadata: Metadata = {
  metadataBase: new URL("https://atlas-studio-topaz.vercel.app"),
  alternates: { canonical: "/" },
  title: "Atlas Studio, Websites for restaurants, cafés, hotels and shops",
  description:
    "Atlas Studio is a small studio in Fès, Morocco. Complete websites for restaurants, cafés, hotels and shops, menus, bookings and ordering included, in English, French and Arabic.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Atlas Studio, Websites for restaurants, cafés, hotels and shops",
    description:
      "Six complete websites you can open and use, menus, carts, bookings and enquiries, built in Fès.",
    type: "website",
    url: "/",
    siteName: "Atlas Studio",
    images: [{ url: "/hero-reference.jpg", width: 584, height: 245, alt: "Atlas Studio" }],
    locale: "en_US",
    alternateLocale: ["fr_FR", "ar_MA"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/hero-reference.jpg"],
    title: "Atlas Studio, Websites for restaurants, cafés, hotels and shops",
    description:
      "Six complete websites you can open and use, menus, carts, bookings and enquiries, built in Fès.",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const saved = (await cookies()).get("atlas-lang")?.value;
  const initialLang = saved === "fr" || saved === "ar" ? saved : "en";
  return (
    <html lang={initialLang} dir={initialLang === "ar" ? "rtl" : "ltr"}>
      <body className={`${serif.variable} ${body.variable} ${mono.variable} ${amiri.variable} ${notoAr.variable} ${grotesk.variable} ${inter.variable} ${poppins.variable}`}>
        <LanguageProvider initialLang={initialLang}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
