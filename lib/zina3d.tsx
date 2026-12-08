// Zina's real catalogue for the 3D shop — the same 6 products, prices and
// colours as the 3D preview. Prices come from the live demo data
// (lib/demos.ts bookingItems) and are never changed by a colour choice.
// Colour names are i18n keys (pv.colour.*); descriptions are pv.product.*.desc.

import type { ReactNode } from "react";

export interface ZinaColour {
  key: string;
  nameKey: string;
  hex: number;
  css: string;
}

export interface ZinaProduct {
  id: string; // booking key: bag | sunglasses | watch | sneakers | candle | perfume
  price: number;
  nameKey: string;
  descKey: string;
  glyph: "bag" | "sun" | "watch" | "shoe" | "candle" | "perfume";
  /** Real photo of this exact product (Unsplash, verified 200 and
      visually checked 2026-12-08: handbag, sunglasses, watch, sneakers,
      lit candle, perfume bottle). Used in the shop grid and mini-grid
      instead of a generic shop photo. */
  photo: string;
  colours: ZinaColour[];
}

const c = (key: string, nameKey: string, hex: number): ZinaColour => ({
  key,
  nameKey,
  hex,
  css: `#${hex.toString(16).padStart(6, "0")}`,
});

export const ZINA_PRODUCTS: ZinaProduct[] = [
  {
    id: "bag",
    photo: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop",
    price: 450,
    nameKey: "pv.product.bag.name",
    descKey: "pv.product.bag.desc",
    glyph: "bag",
    colours: [
      c("tan", "pv.colour.tan", 0xb07a3f),
      c("black", "pv.colour.black", 0x232323),
      c("burgundy", "pv.colour.burgundy", 0x6e1f2a),
      c("sand", "pv.colour.sand", 0xd9c49a),
    ],
  },
  {
    id: "sunglasses",
    photo: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=900&auto=format&fit=crop",
    price: 220,
    nameKey: "pv.product.sunglasses.name",
    descKey: "pv.product.sunglasses.desc",
    glyph: "sun",
    colours: [
      c("tortoise", "pv.colour.tortoise", 0x7a4a21),
      c("black", "pv.colour.black", 0x1d1d1d),
      c("honey", "pv.colour.honey", 0xc98f2e),
      c("sage", "pv.colour.sage", 0x7d8b6a),
    ],
  },
  {
    id: "watch",
    photo: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=900&auto=format&fit=crop",
    price: 590,
    nameKey: "pv.product.watch.name",
    descKey: "pv.product.watch.desc",
    glyph: "watch",
    colours: [
      c("brownStrap", "pv.colour.brownStrap", 0x7c4a24),
      c("blackStrap", "pv.colour.blackStrap", 0x26221e),
      c("tanStrap", "pv.colour.tanStrap", 0xbb8a52),
      c("navyStrap", "pv.colour.navyStrap", 0x27324e),
    ],
  },
  {
    id: "sneakers",
    photo: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=900&auto=format&fit=crop",
    price: 480,
    nameKey: "pv.product.sneakers.name",
    descKey: "pv.product.sneakers.desc",
    glyph: "shoe",
    colours: [
      c("white", "pv.colour.white", 0xf0ece2),
      c("black", "pv.colour.black", 0x242424),
      c("terracotta", "pv.colour.terracotta", 0xb45a38),
      c("olive", "pv.colour.olive", 0x6b7248),
    ],
  },
  {
    id: "candle",
    photo: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=900&auto=format&fit=crop",
    price: 120,
    nameKey: "pv.product.candle.name",
    descKey: "pv.product.candle.desc",
    glyph: "candle",
    colours: [
      c("amber", "pv.colour.amber", 0xc07f2a),
      c("ivory", "pv.colour.ivory", 0xe9e2d2),
      c("rose", "pv.colour.rose", 0xc98a96),
      c("cedar", "pv.colour.cedar", 0x7a5a38),
    ],
  },
  {
    id: "perfume",
    photo: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=900&auto=format&fit=crop",
    price: 350,
    nameKey: "pv.product.perfume.name",
    descKey: "pv.product.perfume.desc",
    glyph: "perfume",
    colours: [
      c("gold", "pv.colour.gold", 0xc9a227),
      c("noir", "pv.colour.noir", 0x2a2a30),
      c("blush", "pv.colour.blush", 0xd9a7a0),
      c("azure", "pv.colour.azure", 0x51748c),
    ],
  },
];

export const FREE_OVER = 300;

export const ZINA_GLYPHS: Record<ZinaProduct["glyph"], ReactNode> = {
  bag: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="6.5" cy="14" r="3.2" /><circle cx="17.5" cy="14" r="3.2" /><path d="M9.7 14h4.6M3.3 13 2 5m19.7 8L22 5" /></svg>
  ),
  watch: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4.4" /><path d="M12 9.5V12l1.8 1.2M9.5 3.5 10 7.8M14.5 3.5 14 7.8M9.5 20.5 10 16.2M14.5 20.5 14 16.2" /></svg>
  ),
  shoe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 16.5V10l5.5 1L14 6.5c.6 2.6 2.4 4.4 5 5.4 1.2.5 2 1.2 2 2.6v2H3z" /><path d="M3 20h18" /></svg>
  ),
  candle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10h10v10H7z" /><path d="M12 10V7.5" /><path d="M12 4.2c.9 1 .9 2 0 2.8-.9-.8-.9-1.8 0-2.8z" /></svg>
  ),
  perfume: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6v4H9zM10 7h4v3l2 2v9H8v-9l2-2V7z" /></svg>
  ),
};
