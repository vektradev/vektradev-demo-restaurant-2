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

export function ContactForm() {
  const { t } = useLocale();
  const { notifyDemo } = useDemoToast();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    notifyDemo();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-5">
      <div>
        <label htmlFor="c-name" className={labelClass}>
          {t.contact.name}
        </label>
        <input id="c-name" type="text" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="c-email" className={labelClass}>
          {t.contact.email}
        </label>
        <input id="c-email" type="email" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="c-message" className={labelClass}>
          {t.contact.message}
        </label>
        <textarea id="c-message" rows={5} required className={fieldClass} />
      </div>
      <Button type="submit" disabled={sent} className="self-start">
        {t.contact.submit}
      </Button>

      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl bg-surface/95 backdrop-blur"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Check size={22} />
            </span>
            <p className="font-heading text-xl text-text">{t.demoToast.title}</p>
            <p className="max-w-xs px-6 text-center text-sm text-text-muted">{t.demoToast.body}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
