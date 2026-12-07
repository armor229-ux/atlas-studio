// Per-demo visual themes for Atlas Studio.
// Each demo gets its own colours, mood, hero treatment, section layout and
// button shape, so no two demos look alike. Content, prices and booking
// behaviour are untouched — only design lives here.
// The main Atlas site (home, navbar, prices, order form) stays editorial
// white and does not use these themes.

export type HeroLayout = "full" | "split" | "center" | "band";
export type SectionLayout = "rows" | "cards" | "tiles";
export type GalleryLayout = "grid3" | "arch" | "wide2" | "strip";

/** Unique TEMPLATE this demo copies (layout, decoration, typography,
    colours, sections) — researched online 2026-12-07 from template
    galleries / award sites. Design inspiration only — never their text,
    photos, brand or logo. One different template per demo. */
export type DemoModel =
  | "bistrofeast" // Bistrofeast (ThemeVault, free) — Dar Zellij
  | "furniro" // Furniro (ThemeWagon, free eCommerce) — Zina
  | "kafe" // Kafe "Pour Over" daylight (ThemeVault, free) — Cafe Ambre
  | "hideaway" // Hideaway luxury inn (ThemeWagon, $39) — Riad Jasmin
  | "foodbar" // Foodbar (Colorlib, free) — Douceur
  | "burger" // Burger (Colorlib, free) — Snack Atlas
  | "beautilicious" // Beautilicious (ThemeVault, free) — Velvet & Blade
  | "arenanion" // Arenanion (ThemeVault, free) — Maison Atlas
  | "medicare" // Medicare (ThemeWagon, $29) — Clinique Nour
  | "gymfitcare" // Gym-Fitcare (ThemeVault, free) — Pulse Club
  | "woox"; // Woox Travel (TemplateMo, free) — Sahara Atlas Travel

export interface DemoTheme {
  /** page background */
  bg: string;
  /** main text */
  ink: string;
  /** secondary text */
  muted: string;
  /** borders / rules */
  line: string;
  /** primary accent (prices, buttons, rules) */
  accent: string;
  /** secondary accent (hover, highlights) */
  accent2: string;
  /** soft tinted background for panels */
  soft: string;
  /** card / input surface */
  surface: string;
  /** corner radius for cards, images, inputs */
  radius: string;
  /** heading font family */
  headFont: "serif" | "sans";
  /** heavy uppercase headings (snack / gym) */
  headUpper?: boolean;
  hero: HeroLayout;
  sections: SectionLayout;
  gallery: GalleryLayout;
  /** button shape */
  button: "pill" | "square" | "slant";
  /** how the content sections render: dotted-leader menu board, product
      cards, editorial listing cards, or bold tiles (researched patterns) */
  menu: "leaders" | "cards" | "tiles" | "listings";
  /** scrolling promo strip under the hero (fast-food / shop / juice-bar pattern) */
  strip: boolean;
  /** quick-facts bar under the hero: hours + location + Book (hotel / restaurant / travel pattern) */
  heroBar: boolean;
  /** unique template this demo copies (see DemoModel) */
  model: DemoModel;
}

export const THEMES: Record<string, DemoTheme> = {
  "dar-zellij": {
    /* Bistrofeast (ThemeVault) exact design tokens, read from the live
       preview's own style.css :root (2026-12-07): primary #d9480f,
       accent #f4b942, ink #141210, body #5a5550, surface #f5f2ec,
       Space Grotesk headings 700 / -0.03em, Inter body 1.65 line-height,
       radius .75rem, btn radius .5rem, section pad clamp(3.5rem,3rem+3vw,6rem),
       container 1200px, navbar 4.75rem. */
    bg: "#ffffff",
    ink: "#141210",
    muted: "#5a5550",
    line: "rgba(20, 18, 16, 0.12)",
    accent: "#d9480f",
    accent2: "#f4b942",
    soft: "#f5f2ec",
    surface: "#ffffff",
    radius: "12px",
    headFont: "sans",
    hero: "split",
    sections: "rows",
    gallery: "grid3",
    button: "square",
    menu: "leaders",
    strip: false,
    heroBar: false,
    model: "bistrofeast",
  },
  zina: {
    /* Furniro (ThemeWagon) exact design tokens, from the template's own
       published design (Poppins; gold #b88e2f; cream #fff3e3 / #f9f1e7;
       card grey #f4f5f7; ink #3a3a3a; muted grey #9f9f9f / #898989;
       discount red #e97171; new teal #2ec1ac; sharp corners). */
    bg: "#ffffff",
    ink: "#3a3a3a",
    muted: "#9f9f9f",
    line: "#d9d9d9",
    accent: "#b88e2f",
    accent2: "#e97171",
    soft: "#fff3e3",
    surface: "#f4f5f7",
    radius: "0px",
    headFont: "sans",
    hero: "full",
    sections: "cards",
    gallery: "grid3",
    button: "square",
    menu: "cards",
    strip: false,
    heroBar: false,
    model: "furniro",
  },
  "cafe-ambre": {
    bg: "#f7f1e6",
    ink: "#171310",
    muted: "#7a5c3e",
    line: "#e8d9c3",
    accent: "#ff5c38",
    accent2: "#7a5c3e",
    soft: "#f3ead9",
    surface: "#fffaf2",
    radius: "16px",
    headFont: "serif",
    hero: "center",
    sections: "rows",
    gallery: "grid3",
    button: "pill",
    menu: "leaders",
    strip: false,
    heroBar: true,
    model: "kafe",
  },
  "riad-jasmin": {
    bg: "#f7f3ec",
    ink: "#22312b",
    muted: "#6b7a72",
    line: "#ddd2ba",
    accent: "#33413a",
    accent2: "#8c7a5b",
    soft: "#efe8d6",
    surface: "#fffdf6",
    radius: "4px",
    headFont: "serif",
    hero: "full",
    sections: "cards",
    gallery: "arch",
    button: "square",
    menu: "listings",
    strip: false,
    heroBar: true,
    model: "hideaway",
  },
  douceur: {
    bg: "#fdf6ec",
    ink: "#4a3b2c",
    muted: "#8a7364",
    line: "#f2ddc0",
    accent: "#e2603f",
    accent2: "#f2a03d",
    soft: "#fdeede",
    surface: "#ffffff",
    radius: "20px",
    headFont: "sans",
    headUpper: true,
    hero: "center",
    sections: "rows",
    gallery: "grid3",
    button: "pill",
    menu: "leaders",
    strip: false,
    heroBar: false,
    model: "foodbar",
  },
  "snack-atlas": {
    bg: "#ffffff",
    ink: "#1d1d1d",
    muted: "#6b6259",
    line: "#efe3d0",
    accent: "#d92323",
    accent2: "#ffc61a",
    soft: "#fff6e0",
    surface: "#fffaf0",
    radius: "8px",
    headFont: "sans",
    headUpper: true,
    hero: "band",
    sections: "tiles",
    gallery: "strip",
    button: "slant",
    menu: "tiles",
    strip: true,
    heroBar: true,
    model: "burger",
  },
  "velvet-blade": {
    bg: "#f7f3ea",
    ink: "#2b2b2b",
    muted: "#7a6f63",
    line: "#e3d9c8",
    accent: "#c9a44a",
    accent2: "#2b2b2b",
    soft: "#efe9dd",
    surface: "#ffffff",
    radius: "4px",
    headFont: "serif",
    hero: "split",
    sections: "rows",
    gallery: "grid3",
    button: "pill",
    menu: "leaders",
    strip: false,
    heroBar: false,
    model: "beautilicious",
  },
  "maison-atlas": {
    bg: "#ffffff",
    ink: "#1f2a3a",
    muted: "#5a6470",
    line: "#dbe2ea",
    accent: "#1f3a5f",
    accent2: "#e8b34b",
    soft: "#f2f5f8",
    surface: "#ffffff",
    radius: "6px",
    headFont: "serif",
    hero: "full",
    sections: "cards",
    gallery: "wide2",
    button: "square",
    menu: "listings",
    strip: false,
    heroBar: true,
    model: "arenanion",
  },
  "clinique-nour": {
    bg: "#f4f8fc",
    ink: "#22303e",
    muted: "#5a6b7d",
    line: "#d5e3f0",
    accent: "#2f7fd0",
    accent2: "#37c6a4",
    soft: "#e8f2fa",
    surface: "#ffffff",
    radius: "12px",
    headFont: "sans",
    hero: "center",
    sections: "cards",
    gallery: "grid3",
    button: "pill",
    menu: "cards",
    strip: false,
    heroBar: true,
    model: "medicare",
  },
  "pulse-club": {
    bg: "#ffffff",
    ink: "#191919",
    muted: "#6b6b6b",
    line: "#e8e2e2",
    accent: "#f2380f",
    accent2: "#191919",
    soft: "#f6f2f0",
    surface: "#ffffff",
    radius: "4px",
    headFont: "sans",
    headUpper: true,
    hero: "band",
    sections: "tiles",
    gallery: "strip",
    button: "square",
    menu: "tiles",
    strip: true,
    heroBar: true,
    model: "gymfitcare",
  },
  "sahara-atlas-travel": {
    bg: "#f2ede4",
    ink: "#2a2a2a",
    muted: "#6f7a7a",
    line: "#ddd5c2",
    accent: "#22b3c1",
    accent2: "#2a2a2a",
    soft: "#e9e2d0",
    surface: "#ffffff",
    radius: "14px",
    headFont: "sans",
    hero: "full",
    sections: "cards",
    gallery: "wide2",
    button: "pill",
    menu: "listings",
    strip: false,
    heroBar: true,
    model: "woox",
  },
};

/** Fallback theme (editorial white) for any demo without a theme entry. */
export const DEFAULT_THEME: DemoTheme = {
  bg: "#ffffff",
  ink: "#111111",
  muted: "#5c5c5c",
  line: "#e8e8e8",
  accent: "#ff5a3c",
  accent2: "#111111",
  soft: "#fafafa",
  surface: "#ffffff",
  radius: "8px",
  headFont: "serif",
  hero: "full",
  sections: "rows",
  gallery: "grid3",
  button: "pill",
  menu: "cards",
  strip: false,
  heroBar: false,
  model: "bistrofeast",
};

export function getTheme(slug: string): DemoTheme {
  return THEMES[slug] ?? DEFAULT_THEME;
}
