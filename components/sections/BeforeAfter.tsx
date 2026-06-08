"use client";

import { useRef, useState, useCallback } from "react";
import { MoveHorizontal } from "lucide-react";
import { restaurant } from "@/lib/config";

/**
 * Draggable before/after slider.
 * "Before" = a deliberately dated late-2000s restaurant site mock.
 * "After"  = a stylised AURUM concept frame. Pure CSS, no screenshots needed.
 */
export function BeforeAfter() {
  const { brand } = restaurant;
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);

  const move = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, pct)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-xl border border-border sm:aspect-[16/9]"
      onMouseMove={(e) => e.buttons === 1 && move(e.clientX)}
      onTouchMove={(e) => move(e.touches[0].clientX)}
    >
      {/* AFTER (new) — full background */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0e0d0b] text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(201,162,75,0.18),transparent_60%)]" />
        <span className="eyebrow relative">Erfurt · Thüringen</span>
        <h3 className="relative font-heading text-5xl font-light tracking-wide text-[#f3efe7] sm:text-7xl">
          {brand.name}
        </h3>
        <p className="relative text-sm text-[#a39c8e]">Fine dining im Herzen von Erfurt</p>
        <div className="relative mt-2 flex gap-3">
          <span className="rounded-full bg-[#c9a24b] px-5 py-2 text-xs text-[#0e0d0b]">
            Tisch reservieren
          </span>
          <span className="rounded-full border border-[#c9a24b]/50 px-5 py-2 text-xs text-[#f3efe7]">
            Speisekarte
          </span>
        </div>
        <span className="absolute bottom-3 right-4 rounded bg-[#c9a24b] px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-[#0e0d0b]">
          Nachher
        </span>
      </div>

      {/* BEFORE (old) — clipped overlay */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <div className="flex h-full w-full flex-col bg-[#e8e4d8] font-[Times_New_Roman,serif] text-[#222]">
          <div className="flex items-center justify-between bg-[#6b1f1f] px-4 py-3 text-white">
            <span className="text-xl font-bold italic">restaurant-demo</span>
            <span className="text-[0.65rem]">Tel: 0361 / 12 34 56</span>
          </div>
          <div className="flex gap-3 bg-[#8a2a2a] px-4 py-1.5 text-[0.65rem] text-[#f0d0a0] underline">
            <span>Startseite</span>
            <span>Speisekarte</span>
            <span>Anfahrt</span>
            <span>Gästebuch</span>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
            <p className="text-2xl font-bold text-[#6b1f1f] underline">Herzlich Willkommen!</p>
            <p className="max-w-md text-[0.7rem] leading-relaxed">
              Schön, dass Sie auf unsere Homepage gefunden haben. Wir bieten gut bürgerliche und
              gehobene Küche. Diese Seite wird zur Zeit überarbeitet.
            </p>
            <p className="animate-pulse text-[0.7rem] font-bold text-[#6b1f1f]">
              ★ NEU: Jetzt mit Mittagstisch! ★
            </p>
            <div className="mt-1 h-16 w-24 border border-[#999] bg-[#ccc] text-[0.55rem] leading-[4rem] text-[#777]">
              [ Bild lädt... ]
            </div>
          </div>
          <div className="bg-[#ddd6c4] px-4 py-1 text-center text-[0.55rem] text-[#666]">
            © 2009 — Best viewed in Internet Explorer 6 · Counter: 004213
          </div>
        </div>
        <span className="absolute bottom-3 left-4 rounded bg-[#6b1f1f] px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-white">
          Vorher
        </span>
      </div>

      {/* handle */}
      <div
        className="absolute top-0 bottom-0 z-10 w-0.5 cursor-ew-resize bg-accent"
        style={{ left: `${pos}%` }}
      >
        <button
          className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-bg text-accent shadow-lg"
          onMouseDown={(e) => e.preventDefault()}
          aria-label="Vorher / Nachher vergleichen"
        >
          <MoveHorizontal size={18} />
        </button>
      </div>
    </div>
  );
}
