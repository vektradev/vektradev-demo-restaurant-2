"use client";

import { useLocale } from "@/lib/locale-context";
import { locales } from "@/lib/i18n";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLocale();
  return (
    <div className={`flex items-center gap-1 text-xs ${className}`}>
      {locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setLocale(l)}
            aria-pressed={locale === l}
            className={`uppercase tracking-widest transition-colors ${
              locale === l ? "text-accent" : "text-text-muted hover:text-text"
            }`}
          >
            {l}
          </button>
          {i < locales.length - 1 && <span className="text-text-muted/40">/</span>}
        </span>
      ))}
    </div>
  );
}
