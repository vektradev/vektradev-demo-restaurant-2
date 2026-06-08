import type { ReactNode } from "react";
import { DemoBanner } from "@/components/ui/DemoBanner";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <DemoBanner />
      <Header />
      <main className="min-h-[60vh]">{children}</main>
      <Footer />
    </>
  );
}

/** Slim hero used at the top of inner pages. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="border-b border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-5 text-center sm:px-8">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="font-heading text-5xl font-light leading-tight text-text sm:text-6xl">
          {title}
        </h1>
        {subtitle && <p className="max-w-xl text-base text-text-muted sm:text-lg">{subtitle}</p>}
        <span className="rule mt-2 w-24" />
      </div>
    </section>
  );
}
