"use client";

import { PageShell, PageHeader } from "@/components/ui/PageShell";
import { MenuSection } from "@/components/sections/MenuSection";
import { useLocale } from "@/lib/locale-context";

export default function MenuPage() {
  const { t } = useLocale();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Carte"
        title={t.sections.menuTitle}
        subtitle={t.sections.menuSubtitle}
      />
      <MenuSection showHeading={false} />
    </PageShell>
  );
}
