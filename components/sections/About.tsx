"use client";

import Image from "next/image";
import { useLocale } from "@/lib/locale-context";
import { restaurant } from "@/lib/config";
import { Reveal } from "@/components/ui/Reveal";

const story = {
  de: [
    "restaurant-demo ist aus einer einfachen Überzeugung entstanden: dass große Küche aus Nähe wächst — zur Saison, zur Region, zum Gast.",
    "In unserer offenen Küche im Herzen Erfurts verbinden wir Thüringer Produkte mit französischer Präzision. Jeden Abend entsteht ein Menü, das den Augenblick einfängt.",
  ],
  en: [
    "restaurant-demo grew from a simple conviction: that great cooking comes from closeness — to the season, the region, the guest.",
    "In our open kitchen in the heart of Erfurt we pair Thuringian produce with French precision. Each evening a menu takes shape that captures the moment.",
  ],
};

export function About() {
  const { t, locale } = useLocale();
  return (
    <section id="about" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src={restaurant.aboutImage}
              alt={t.sections.aboutTitle}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {/* floating accent frame */}
          <div className="absolute -bottom-5 -right-5 -z-0 hidden h-32 w-32 border border-accent/40 sm:block" />
        </Reveal>

        <Reveal delay={0.15} className="flex flex-col gap-6">
          <span className="eyebrow">Seit 2014 · Erfurt</span>
          <h2 className="font-heading text-4xl font-light leading-tight text-text sm:text-5xl">
            {t.sections.aboutTitle}
          </h2>
          <span className="rule w-24" />
          {story[locale].map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-text-muted sm:text-lg">
              {p}
            </p>
          ))}
          <p className="mt-2 font-heading text-2xl italic text-accent">— Küchenchef J. Vogel</p>
        </Reveal>
      </div>
    </section>
  );
}
