"use client";

import { PageShell, PageHeader } from "@/components/ui/PageShell";
import { LegalProse, PlaceholderNote } from "@/components/ui/Legal";
import { restaurant } from "@/lib/config";

export default function ImpressumPage() {
  const { brand, contact } = restaurant;
  return (
    <PageShell>
      <PageHeader eyebrow="§ 5 DDG" title="Impressum" />
      <LegalProse>
        <PlaceholderNote />

        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          {brand.name}
          <br />
          [Betreibergesellschaft / Inhaber — Platzhalter]
          <br />
          {contact.street}
          <br />
          {contact.zip} {contact.city}
        </p>

        <h2>Vertreten durch</h2>
        <p>[Geschäftsführer / verantwortliche Person — Platzhalter]</p>

        <h2>Kontakt</h2>
        <p>
          Telefon: {contact.phone}
          <br />
          E-Mail: {contact.email}
        </p>

        <h2>Umsatzsteuer-ID</h2>
        <p>
          Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
          <br />
          [DE — Platzhalter]
        </p>

        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>
          [Name, Anschrift — Platzhalter]
          <br />
          {contact.zip} {contact.city}
        </p>

        <h2>Streitschlichtung</h2>
        <p>
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
          <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">
            https://ec.europa.eu/consumers/odr/
          </a>
          . Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor
          einer Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </LegalProse>
    </PageShell>
  );
}
