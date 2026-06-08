"use client";

import { Check, X } from "lucide-react";
import { PageShell, PageHeader } from "@/components/ui/PageShell";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const comparison = [
  { label: "Mobile-optimiert (Smartphone)", before: false, after: true },
  { label: "Impressum & Datenschutz (DSGVO)", before: false, after: true },
  { label: "Online-Tischreservierung", before: false, after: true },
  { label: "Aktuelle, lesbare Speisekarte", before: false, after: true },
  { label: "Schnelle Ladezeit (Performance)", before: false, after: true },
  { label: "Google-Maps & Anfahrt", before: true, after: true },
  { label: "Mehrsprachig (DE / EN)", before: false, after: true },
  { label: "Zeitgemäßes, hochwertiges Design", before: false, after: true },
];

export default function PreviewPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Nur für Sie · vertraulich"
        title="Before / After"
        subtitle="Ein unverbindlicher Konzeptvergleich: die heutige Website gegenüber unserem Vorschlag."
      />

      <section className="bg-bg py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <BeforeAfter />
            <p className="mt-4 text-center text-sm text-text-muted">
              ← Ziehen Sie den Regler, um zu vergleichen →
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-16">
            <div className="overflow-hidden rounded-xl border border-border">
              <div className="grid grid-cols-[1fr_auto_auto] gap-px bg-border text-sm">
                <div className="bg-surface px-5 py-4 font-heading text-lg text-text">Funktion</div>
                <div className="bg-surface px-5 py-4 text-center text-xs uppercase tracking-widest text-text-muted">
                  Vorher
                </div>
                <div className="bg-surface px-5 py-4 text-center text-xs uppercase tracking-widest text-accent">
                  Nachher
                </div>
                {comparison.map((row) => (
                  <Row key={row.label} {...row} />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="mt-16 flex flex-col items-center gap-6 text-center">
            <h3 className="font-heading text-3xl font-light text-text sm:text-4xl">
              Gefällt Ihnen die Richtung?
            </h3>
            <p className="max-w-lg text-text-muted">
              Diese Vorschau ist unverbindlich und kostenfrei. Auf Wunsch passen wir Farben, Fotos
              und Texte vollständig an Ihr Haus an.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/">Konzept ansehen</ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Kontakt aufnehmen
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

function Row({ label, before, after }: { label: string; before: boolean; after: boolean }) {
  return (
    <>
      <div className="bg-surface/50 px-5 py-4 text-text-muted">{label}</div>
      <div className="flex items-center justify-center bg-surface/50 px-5 py-4">
        {before ? (
          <Check size={18} className="text-text-muted" />
        ) : (
          <X size={18} className="text-[#a14a4a]" />
        )}
      </div>
      <div className="flex items-center justify-center bg-surface/50 px-5 py-4">
        {after ? (
          <Check size={18} className="text-accent" />
        ) : (
          <X size={18} className="text-text-muted" />
        )}
      </div>
    </>
  );
}
