import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Atlas Studio, Websites for restaurants, cafés, hotels and shops",
  description:
    "Atlas Studio is a small studio in Fès, Morocco. Complete websites for restaurants, cafés, hotels and shops, menus, bookings and ordering included, in English, French and Arabic.",
  alternates: {
    canonical: "https://atlas-studio-topaz.vercel.app/",
    languages: {
      en: "https://atlas-studio-topaz.vercel.app/",
      fr: "https://atlas-studio-topaz.vercel.app/fr",
      ar: "https://atlas-studio-topaz.vercel.app/ar",
      "x-default": "https://atlas-studio-topaz.vercel.app/",
    },
  },
  openGraph: {
    title: "Atlas Studio, Websites for restaurants, cafés, hotels and shops",
    description: "Six complete websites you can open and use, menus, carts, bookings and enquiries, built in Fès.",
    url: "https://atlas-studio-topaz.vercel.app",
    siteName: "Atlas Studio",
    locale: "en_US",
    images: [
      {
        url: "https://atlas-studio-topaz.vercel.app/assets/img/og-atlas-studio.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Atlas Studio, Websites for restaurants, cafés, hotels and shops",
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
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
