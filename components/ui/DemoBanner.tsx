"use client";

import { Eye } from "lucide-react";
import { useLocale } from "@/lib/locale-context";

/** Thin, fixed band marking this as an unsolicited concept preview. */
export function DemoBanner() {
  const { t } = useLocale();
  return (
    <div className="relative z-50 flex items-center justify-center gap-2 border-b border-accent/20 bg-surface/90 px-4 py-1.5 text-center text-[0.7rem] tracking-wide text-text-muted backdrop-blur">
      <Eye size={13} className="text-accent" />
      <span>{t.demoBanner}</span>
    </div>
  );
}
