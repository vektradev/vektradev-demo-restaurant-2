import type { ReactNode } from "react";

/** Shared prose styling for the legal placeholder pages. */
export function LegalProse({ children }: { children: ReactNode }) {
  return (
    <section className="bg-bg py-16 sm:py-20">
      <div className="legal mx-auto max-w-3xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function PlaceholderNote() {
  return (
    <div className="mb-10 rounded-lg border border-accent/30 bg-surface px-5 py-4 text-sm text-text-muted">
      <strong className="text-accent">Hinweis (Demo):</strong> Dies ist eine Platzhalter-Seite
      für die Konzept-Vorschau. Vor dem Live-Gang werden hier die echten, rechtlich verbindlichen
      Angaben eingetragen.
    </div>
  );
}
