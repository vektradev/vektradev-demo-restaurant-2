"use client";

import { Star } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { restaurant } from "@/lib/config";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";

export function Reviews() {
  const { t, locale } = useLocale();
  const { reviews } = restaurant;

  return (
    <section className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 flex justify-center">
          <SectionHeading eyebrow="Gästebuch" title={t.sections.reviewsTitle} />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              key={r.author}
              delay={i * 0.1}
              className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-7"
            >
              <div className="flex gap-1 text-accent">
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="flex-1 font-heading text-lg italic leading-relaxed text-text">
                “{r.text[locale]}”
              </p>
              <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
                <span className="text-text">{r.author}</span>
                <span className="text-text-muted">{r.source}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
