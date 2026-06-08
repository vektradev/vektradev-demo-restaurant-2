"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLocale } from "@/lib/locale-context";

interface ToastContextValue {
  /** Trigger the "this is a demo, form not active" toast. */
  notifyDemo: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function DemoToastProvider({ children }: { children: ReactNode }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);

  const notifyDemo = useCallback(() => {
    setOpen(true);
    window.clearTimeout((notifyDemo as unknown as { _t?: number })._t);
    (notifyDemo as unknown as { _t?: number })._t = window.setTimeout(
      () => setOpen(false),
      4200
    );
  }, []);

  return (
    <ToastContext.Provider value={{ notifyDemo }}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 px-4"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start gap-3 rounded-xl border border-accent/30 bg-surface-elevated/95 px-5 py-4 shadow-2xl backdrop-blur">
              <span className="mt-0.5 text-accent">
                <Sparkles size={18} />
              </span>
              <div>
                <p className="font-heading text-base text-text">{t.demoToast.title}</p>
                <p className="mt-0.5 max-w-xs text-sm text-text-muted">{t.demoToast.body}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  );
}

export function useDemoToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useDemoToast must be used within a DemoToastProvider");
  return ctx;
}
