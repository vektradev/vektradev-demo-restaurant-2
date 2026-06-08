"use client";

import { PageShell, PageHeader } from "@/components/ui/PageShell";
import { ReservationForm } from "@/components/sections/ReservationForm";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { useLocale } from "@/lib/locale-context";

export default function ReservationPage() {
  const { t } = useLocale();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Réservation"
        title={t.sections.reservationTitle}
        subtitle={t.sections.reservationSubtitle}
      />
      <section className="bg-bg py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.6fr_1fr]">
          <ReservationForm />
          <OpeningHours />
        </div>
      </section>
    </PageShell>
  );
}
