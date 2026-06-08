export type Locale = "de" | "en";

export interface ThemeTokens {
  /** Page background (deep, elegant base) */
  bg: string;
  /** Slightly raised surface */
  surface: string;
  /** Card / elevated surface */
  surfaceElevated: string;
  /** Primary text on bg */
  text: string;
  /** Muted / secondary text */
  textMuted: string;
  /** Brand accent (gold / bordeaux / green ...) */
  accent: string;
  /** Accent on hover / brighter */
  accentBright: string;
  /** Foreground that sits ON the accent */
  accentForeground: string;
  /** Hairline borders */
  border: string;
}

export interface BrandConfig {
  name: string;
  /** Short word used for the monogram / logo mark */
  monogram: string;
  slogan: { de: string; en: string };
  fontHeading: string;
  fontBody: string;
  theme: ThemeTokens;
}

export interface OpeningHour {
  day: { de: string; en: string };
  hours: string; // e.g. "18:00 – 23:00" or "Geschlossen"
  closed?: boolean;
}

export interface ContactConfig {
  street: string;
  zip: string;
  city: string;
  phone: string;
  email: string;
  mapEmbedQuery: string; // used for the Google Maps embed
  directionsUrl: string;
  openingHours: OpeningHour[];
}

export interface SocialConfig {
  instagram?: string;
  facebook?: string;
  googleMaps?: string;
}

export interface FeatureFlags {
  reservation: boolean;
  gallery: boolean;
  menuPdf: boolean;
  newsletter: boolean;
}

export interface MenuItem {
  name: { de: string; en: string };
  description: { de: string; en: string };
  price: string;
  tags?: string[]; // e.g. ["vegan", "signature"]
}

export interface MenuCategory {
  id: string;
  title: { de: string; en: string };
  note?: { de: string; en: string };
  items: MenuItem[];
}

export interface GalleryImage {
  src: string;
  alt: { de: string; en: string };
  /** layout span hint for the masonry grid */
  span?: "wide" | "tall" | "normal";
}

export interface Review {
  author: string;
  rating: number; // 1..5
  text: { de: string; en: string };
  source: string; // "Google", "TripAdvisor", ...
}

export interface RestaurantConfig {
  slug: string;
  brand: BrandConfig;
  contact: ContactConfig;
  social: SocialConfig;
  features: FeatureFlags;
  heroImage: string;
  aboutImage: string;
  menu: MenuCategory[];
  gallery: GalleryImage[];
  reviews: Review[];
}
