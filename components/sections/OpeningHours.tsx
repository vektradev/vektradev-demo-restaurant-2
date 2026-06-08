"use client";

import { Clock } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { restaurant } from "@/lib/config";
import { Reveal } from "@/components/ui/Reveal";

export function OpeningHours() {
  const { t, locale } = useLocale();
  const { openingHours } = restaurant.contact;

  return (
    <Reveal className="rounded-xl border border-border bg-surface-elevated/60 p-8">
      <div className="mb-6 flex items-center gap-3">
        <Clock size={18} className="text-accent" />
        <h3 className="font-heading text-2xl text-text">{t.sections.hoursTitle}</h3>
      </div>
      <ul className="flex flex-col gap-3">
        {openingHours.map((row) => (
          <li
            key={row.day.en}
            className="flex items-center justify-between border-b border-border/50 pb-3 text-sm last:border-0 last:pb-0"
          >
            <span className="text-text-muted">{row.day[locale]}</span>
            <span className={row.closed ? "text-text-muted/60" : "text-text"}>
              {row.closed ? t.closed : row.hours}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
