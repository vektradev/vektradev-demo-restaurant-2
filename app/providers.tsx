"use client";

import type { ReactNode } from "react";
import { LocaleProvider } from "@/lib/locale-context";
import { DemoToastProvider } from "@/components/ui/DemoToast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <DemoToastProvider>{children}</DemoToastProvider>
    </LocaleProvider>
  );
}
