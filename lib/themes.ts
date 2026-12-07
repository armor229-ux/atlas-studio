// Per-demo visual themes for Atlas Studio.
// Each demo gets its own colours, mood, hero treatment, section layout and
// button shape, so no two demos look alike. Content, prices and booking
// behaviour are untouched — only design lives here.
// The main Atlas site (home, navbar, prices, order form) stays editorial
// white and does not use these themes.

export type HeroLayout = "full" | "split" | "center" | "band";
export type SectionLayout = "rows" | "cards" | "tiles";
export type GalleryLayout = "grid3" | "arch" | "wide2" | "strip";

/** Famous real site whose STRUCTURE this demo copies (layout, section
    order, hero treatment, card shapes, booking/order flow).
    Design inspiration only — never their text, photos, brand or logo. */
export type DemoModel =
  | "canlis"
  | "mcdonalds"
  | "zara"
  | "starbucks"
  | "fourseasons"
  | "magnolia"
  | "heritage"
  | "sothebys"
  | "mayo"
  | "equinox"
  | "intrepid";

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
  /** famous site whose structure this demo copies (see DemoModel) */
  model: DemoModel;
}

export const THEMES: Record<string, DemoTheme> = {
  "dar-zellij": {
    bg: "#141210",
    ink: "#f5efe6",
    muted: "#b8b0a4",
    line: "#2e2822",
    accent: "#c9a227",
    accent2: "#8c6d1f",
    soft: "#1d1915",
    surface: "#201b16",
    radius: "2px",
    headFont: "serif",
    hero: "full",
    sections: "rows",
    gallery: "grid3",
    button: "pill",
    menu: "leaders",
    strip: false,
    heroBar: true,
    model: "canlis",
  },
  zina: {
    bg: "#ffffff",
    ink: "#111111",
    muted: "#666666",
    line: "#eeeeee",
    accent: "#ff2d55",
    accent2: "#111111",
    soft: "#fff5f7",
    surface: "#ffffff",
    radius: "14px",
    headFont: "sans",
    hero: "full",
    sections: "cards",
    gallery: "grid3",
    button: "pill",
    menu: "cards",
    strip: false,
    heroBar: false,
    model: "zara",
  },
  "cafe-ambre": {
    bg: "#faf3e7",
    ink: "#3b2a1e",
    muted: "#8a7364",
    line: "#e8d9c3",
    accent: "#c05a2e",
    accent2: "#8a4b2a",
    soft: "#f3e6d3",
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
    model: "starbucks",
  },
  "riad-jasmin": {
    bg: "#fdf9ef",
    ink: "#1e2b26",
    muted: "#6b7a72",
    line: "#e6dcc4",
    accent: "#0f5d4a",
    accent2: "#b08d3e",
    soft: "#f2ecdb",
    surface: "#fffdf6",
    radius: "8px",
    headFont: "serif",
    hero: "full",
    sections: "cards",
    gallery: "arch",
    button: "pill",
    menu: "listings",
    strip: false,
    heroBar: true,
    model: "fourseasons",
  },
  douceur: {
    bg: "#fffaf5",
    ink: "#2b1a1a",
    muted: "#8a6f6f",
    line: "#ffd9e0",
    accent: "#ff8a00",
    accent2: "#e83e8c",
    soft: "#fff0e0",
    surface: "#ffffff",
    radius: "24px",
    headFont: "sans",
    hero: "center",
    sections: "cards",
    gallery: "grid3",
    button: "pill",
    menu: "cards",
    strip: true,
    heroBar: false,
    model: "magnolia",
  },
  "snack-atlas": {
    bg: "#1c1a17",
    ink: "#fff6e8",
    muted: "#c9b8a3",
    line: "#3a332b",
    accent: "#e6392b",
    accent2: "#ffb703",
    soft: "#262019",
    surface: "#2a241d",
    radius: "0px",
    headFont: "sans",
    headUpper: true,
    hero: "band",
    sections: "tiles",
    gallery: "strip",
    button: "slant",
    menu: "tiles",
    strip: true,
    heroBar: true,
    model: "mcdonalds",
  },
  "velvet-blade": {
    bg: "#1a130f",
    ink: "#f3ead9",
    muted: "#b39a7a",
    line: "#3a2c20",
    accent: "#c98a4b",
    accent2: "#8c5a2e",
    soft: "#241a12",
    surface: "#2a1e14",
    radius: "4px",
    headFont: "serif",
    hero: "split",
    sections: "rows",
    gallery: "grid3",
    button: "pill",
    menu: "leaders",
    strip: false,
    heroBar: false,
    model: "heritage",
  },
  "maison-atlas": {
    bg: "#fbf8f1",
    ink: "#14264a",
    muted: "#5c6b85",
    line: "#e3ddcc",
    accent: "#14264a",
    accent2: "#b08d3e",
    soft: "#f2ecdd",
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
    model: "sothebys",
  },
  "clinique-nour": {
    bg: "#ffffff",
    ink: "#123332",
    muted: "#5a7a78",
    line: "#d8e8e6",
    accent: "#0e7c7b",
    accent2: "#7fd1c0",
    soft: "#eaf6f4",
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
    model: "mayo",
  },
  "pulse-club": {
    bg: "#14161a",
    ink: "#f2f5f0",
    muted: "#9aa39a",
    line: "#2a2e26",
    accent: "#c8f31d",
    accent2: "#ffffff",
    soft: "#1d2019",
    surface: "#1e221c",
    radius: "0px",
    headFont: "sans",
    headUpper: true,
    hero: "band",
    sections: "tiles",
    gallery: "strip",
    button: "square",
    menu: "tiles",
    strip: true,
    heroBar: true,
    model: "equinox",
  },
  "sahara-atlas-travel": {
    bg: "#f6ead3",
    ink: "#20302c",
    muted: "#6f7a6a",
    line: "#e3d3ae",
    accent: "#0d4f4a",
    accent2: "#e86a2c",
    soft: "#efe0bd",
    surface: "#fff8ea",
    radius: "18px",
    headFont: "serif",
    hero: "full",
    sections: "cards",
    gallery: "wide2",
    button: "pill",
    menu: "listings",
    strip: false,
    heroBar: true,
    model: "intrepid",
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
  model: "canlis",
};

export function getTheme(slug: string): DemoTheme {
  return THEMES[slug] ?? DEFAULT_THEME;
}
