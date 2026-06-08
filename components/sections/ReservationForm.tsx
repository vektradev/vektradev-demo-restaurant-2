"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { useDemoToast } from "@/components/ui/DemoToast";
import { Button } from "@/components/ui/Button";

const fieldClass =
  "w-full rounded-lg border border-border bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-text-muted/60 outline-none transition-colors focus:border-accent";
const labelClass = "mb-2 block text-xs uppercase tracking-widest text-text-muted";

export function ReservationForm() {
  const { t } = useLocale();
  const { notifyDemo } = useDemoToast();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Demo mode: no real request — show success state + demo notice.
    setSent(true);
    notifyDemo();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="relative rounded-2xl border border-border bg-surface-elevated/60 p-7 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="r-date" className={labelClass}>
            {t.reservation.date}
          </label>
          <input id="r-date" type="date" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor="r-time" className={labelClass}>
            {t.reservation.time}
          </label>
          <input id="r-time" type="time" required className={fieldClass} defaultValue="19:00" />
        </div>
        <div>
          <label htmlFor="r-guests" className={labelClass}>
            {t.reservation.guests}
          </label>
          <select id="r-guests" className={fieldClass} defaultValue="2">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? t.reservation.guest : t.reservation.guestsPlural}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="r-name" className={labelClass}>
            {t.reservation.name}
          </label>
          <input id="r-name" type="text" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor="r-email" className={labelClass}>
            {t.reservation.email}
          </label>
          <input id="r-email" type="email" required className={fieldClass} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="r-notes" className={labelClass}>
          {t.reservation.notes}
        </label>
        <textarea id="r-notes" rows={3} className={fieldClass} />
      </div>

      <div className="mt-7 flex justify-end">
        <Button type="submit" disabled={sent}>
          {t.reservation.submit}
        </Button>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface-elevated/95 backdrop-blur"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Check size={26} />
            </span>
            <p className="font-heading text-2xl text-text">{t.demoToast.title}</p>
            <p className="max-w-xs px-6 text-center text-sm text-text-muted">
              {t.demoToast.body}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
