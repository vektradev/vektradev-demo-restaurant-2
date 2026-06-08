"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { restaurant } from "@/lib/config";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";

const spanClass: Record<string, string> = {
  wide: "sm:col-span-2",
  tall: "sm:row-span-2",
  normal: "",
};

export function Gallery({ showHeading = true }: { showHeading?: boolean }) {
  const { t, locale } = useLocale();
  const { gallery } = restaurant;
  const [index, setIndex] = useState<number | null>(null);

  const close = () => setIndex(null);
  const next = () => setIndex((i) => (i === null ? i : (i + 1) % gallery.length));
  const prev = () =>
    setIndex((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length));

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  return (
    <section id="gallery" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {showHeading && (
          <div className="mb-14 flex justify-center">
            <SectionHeading
              eyebrow="Impressionen"
              title={t.sections.galleryTitle}
              subtitle={t.sections.gallerySubtitle}
            />
          </div>
        )}

        <div className="grid auto-rows-[220px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {gallery.map((img, i) => (
            <Reveal
              key={img.src}
              delay={i * 0.06}
              className={`group relative overflow-hidden rounded-lg ${spanClass[img.span ?? "normal"]}`}
            >
              <button
                onClick={() => setIndex(i)}
                className="relative block h-full w-full"
                aria-label={img.alt[locale]}
              >
                <Image
                  src={img.src}
                  alt={img.alt[locale]}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-bg/0 transition-colors duration-500 group-hover:bg-bg/30" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/95 p-4 backdrop-blur"
            onClick={close}
          >
            <button
              className="absolute right-5 top-5 text-text-muted transition-colors hover:text-accent"
              onClick={close}
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <button
              className="absolute left-4 text-text-muted transition-colors hover:text-accent"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
            >
              <ChevronLeft size={38} />
            </button>
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-[70vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={gallery[index].src}
                alt={gallery[index].alt[locale]}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>
            <button
              className="absolute right-4 text-text-muted transition-colors hover:text-accent"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
            >
              <ChevronRight size={38} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
