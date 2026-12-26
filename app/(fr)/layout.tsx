import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Atlas Studio, Sites web pour restaurants, cafés, hôtels et boutiques",
  description:
    "Atlas Studio est un petit studio à Fès, au Maroc. Des sites web complets pour restaurants, cafés, hôtels et boutiques, menus, réservations et commandes inclus, en anglais, français et arabe.",
  alternates: {
    canonical: "https://atlas-studio-topaz.vercel.app/fr",
    languages: {
      en: "https://atlas-studio-topaz.vercel.app/",
      fr: "https://atlas-studio-topaz.vercel.app/fr",
      ar: "https://atlas-studio-topaz.vercel.app/ar",
      "x-default": "https://atlas-studio-topaz.vercel.app/",
    },
  },
  openGraph: {
    title: "Atlas Studio, Sites web pour restaurants, cafés, hôtels et boutiques",
    description: "Six sites web complets à ouvrir et à utiliser, menus, paniers, réservations et demandes, créés à Fès.",
    url: "https://atlas-studio-topaz.vercel.app/fr",
    siteName: "Atlas Studio",
    locale: "fr_FR",
    images: [
      {
        url: "https://atlas-studio-topaz.vercel.app/assets/img/og-atlas-studio.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Atlas Studio, Sites web pour restaurants, cafés, hôtels et boutiques",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Studio",
    images: ["https://atlas-studio-topaz.vercel.app/assets/img/og-atlas-studio.png"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/assets/img/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
