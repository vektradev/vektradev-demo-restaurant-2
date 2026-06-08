"use client";

import { useLocale } from "@/lib/locale-context";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";
import { ReservationForm } from "./ReservationForm";

export function ReservationSection() {
  const { t } = useLocale();
  return (
    <section id="reservation" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-14 flex justify-center">
          <SectionHeading
            eyebrow="Réservation"
            title={t.sections.reservationTitle}
            subtitle={t.sections.reservationSubtitle}
          />
        </div>
        <Reveal delay={0.1}>
          <ReservationForm />
        </Reveal>
      </div>
    </section>
  );
}
