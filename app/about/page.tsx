"use client";

import { PageShell } from "@/components/ui/PageShell";
import { About } from "@/components/sections/About";
import { Reviews } from "@/components/sections/Reviews";

export default function AboutPage() {
  return (
    <PageShell>
      <About />
      <Reviews />
    </PageShell>
  );
}
