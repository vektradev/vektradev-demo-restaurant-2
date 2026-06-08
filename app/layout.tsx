import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { restaurant } from "@/lib/config";

const heading = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${restaurant.brand.name} — ${restaurant.brand.slogan.de}`,
  description: restaurant.brand.slogan.de,
  // Demo: never index a cold-outreach preview.
  robots: { index: false, follow: false },
};

const theme = restaurant.brand.theme;
const themeStyle = {
  "--color-bg": theme.bg,
  "--color-surface": theme.surface,
  "--color-surface-elevated": theme.surfaceElevated,
  "--color-text": theme.text,
  "--color-text-muted": theme.textMuted,
  "--color-accent": theme.accent,
  "--color-accent-bright": theme.accentBright,
  "--color-accent-foreground": theme.accentForeground,
  "--color-border": theme.border,
} as React.CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${heading.variable} ${body.variable}`} style={themeStyle}>
      <body className="grain antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
