"use client";

import { PageShell, PageHeader } from "@/components/ui/PageShell";
import { Gallery } from "@/components/sections/Gallery";
import { useLocale } from "@/lib/locale-context";

export default function GalleryPage() {
  const { t } = useLocale();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Impressionen"
        title={t.sections.galleryTitle}
        subtitle={t.sections.gallerySubtitle}
      />
      <Gallery showHeading={false} />
    </PageShell>
  );
}
