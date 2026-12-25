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
        url: "https://atlas-studio-topaz.vercel.app/assets/img/hero@2x.png",
        alt: "Atlas Studio، مواقع إلكترونية للمطاعم والمقاهي والفنادق والمتاجر",
      },
    ],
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
