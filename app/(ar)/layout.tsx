import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Atlas Studio، مواقع إلكترونية للمطاعم والمقاهي والفنادق والمتاجر",
  description:
    "Atlas Studio استوديو صغير في فاس، المغرب. مواقع إلكترونية كاملة للمطاعم والمقاهي والفنادق والمتاجر، تشمل القوائم والحجوزات والطلبات، بالإنجليزية والفرنسية والعربية.",
  alternates: {
    canonical: "https://atlas-studio-topaz.vercel.app/ar",
    languages: {
      en: "https://atlas-studio-topaz.vercel.app/",
      fr: "https://atlas-studio-topaz.vercel.app/fr",
      ar: "https://atlas-studio-topaz.vercel.app/ar",
      "x-default": "https://atlas-studio-topaz.vercel.app/",
    },
  },
  openGraph: {
    title: "Atlas Studio، مواقع إلكترونية للمطاعم والمقاهي والفنادق والمتاجر",
    description: "ستة مواقع إلكترونية كاملة يمكن فتحها واستخدامها، قوائم وسلال وحجوزات واستفسارات، صُنعت في فاس.",
    url: "https://atlas-studio-topaz.vercel.app/ar",
    siteName: "Atlas Studio",
    locale: "ar_MA",
    images: [
      {
        url: "https://atlas-studio-topaz.vercel.app/assets/img/og-atlas-studio.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Atlas Studio، مواقع إلكترونية للمطاعم والمقاهي والفنادق والمتاجر",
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
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
