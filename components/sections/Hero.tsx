"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { restaurant } from "@/lib/config";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  const { t, locale } = useLocale();
  const { brand, heroImage, contact } = restaurant;

  return (
    <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden">
      <Image
        src={heroImage}
        alt={brand.name}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* layered vignette for depth + legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/50 to-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-bg)_95%)]" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="eyebrow"
        >
          {contact.city} · Thüringen
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-6 font-heading text-6xl font-light leading-[0.95] text-text sm:text-7xl md:text-8xl lg:text-9xl"
        >
          {brand.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-6 max-w-xl text-lg text-text-muted sm:text-xl"
        >
          {brand.slogan[locale]}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <ButtonLink href="/menu" variant="outline">
            {t.hero.menuCta}
          </ButtonLink>
          <ButtonLink href="/reservation">{t.hero.reserveCta}</ButtonLink>
        </motion.div>
      </div>

      <motion.a
        href="#menu"
        aria-label={t.hero.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-text-muted"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">{t.hero.scroll}</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-accent" />
        </motion.span>
      </motion.a>
    </section>
  );
}
