"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/lib/locale-context";
import { restaurant } from "@/lib/config";
import { SectionHeading } from "@/components/ui/Reveal";

export function MenuSection({ showHeading = true }: { showHeading?: boolean }) {
  const { t, locale } = useLocale();
  const { menu } = restaurant;
  const [active, setActive] = useState(menu[0].id);
  const category = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <section id="menu" className="relative bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {showHeading && (
          <div className="mb-14 flex justify-center">
            <SectionHeading
              eyebrow="Carte"
              title={t.sections.menuTitle}
              subtitle={t.sections.menuSubtitle}
            />
          </div>
        )}

        {/* category tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-x-2 gap-y-3">
          {menu.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`relative rounded-full px-5 py-2 text-sm tracking-wide transition-colors ${
                active === c.id ? "text-accent-foreground" : "text-text-muted hover:text-text"
              }`}
            >
              {active === c.id && (
                <motion.span
                  layoutId="menu-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {c.title[locale]}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
          >
            {category.note && (
              <p className="mx-auto mb-10 max-w-lg text-center font-heading text-lg italic text-text-muted">
                {category.note[locale]}
              </p>
            )}
            <ul className="flex flex-col divide-y divide-border">
              {category.items.map((item) => (
                <li key={item.name.en} className="group flex items-baseline gap-4 py-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-heading text-2xl text-text transition-colors group-hover:text-accent">
                        {item.name[locale]}
                      </h3>
                      {item.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-accent/30 px-2.5 py-0.5 text-[0.6rem] uppercase tracking-widest text-accent"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-1.5 max-w-xl text-sm text-text-muted">
                      {item.description[locale]}
                    </p>
                  </div>
                  {/* dotted leader to price — classic fine-dining menu detail */}
                  <span className="hidden flex-1 translate-y-[-4px] border-b border-dotted border-border sm:block" />
                  <span className="whitespace-nowrap font-heading text-xl text-accent">
                    € {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
