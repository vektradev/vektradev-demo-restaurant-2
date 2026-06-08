"use client";

import { PageShell, PageHeader } from "@/components/ui/PageShell";
import { LegalProse, PlaceholderNote } from "@/components/ui/Legal";
import { restaurant } from "@/lib/config";

export default function DatenschutzPage() {
  const { brand, contact } = restaurant;
  return (
    <PageShell>
      <PageHeader eyebrow="DSGVO" title="Datenschutzerklärung" />
      <LegalProse>
        <PlaceholderNote />

        <h2>1. Datenschutz auf einen Blick</h2>
        <p>
          Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
          personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten
          sind alle Daten, mit denen Sie persönlich identifiziert werden können.
        </p>

        <h2>2. Verantwortliche Stelle</h2>
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website ist:
          <br />
          {brand.name}, {contact.street}, {contact.zip} {contact.city}
          <br />
          E-Mail: {contact.email}
        </p>

        <h2>3. Erfassung von Daten auf dieser Website</h2>
        <h3>Server-Log-Dateien</h3>
        <p>
          Der Provider der Seiten erhebt und speichert automatisch Informationen in sogenannten
          Server-Log-Dateien, die Ihr Browser automatisch übermittelt (Browsertyp, Betriebssystem,
          Referrer-URL, Uhrzeit der Serveranfrage). Eine Zusammenführung dieser Daten mit anderen
          Datenquellen wird nicht vorgenommen.
        </p>

        <h3>Kontakt- und Reservierungsformular</h3>
        <p>
          <strong className="text-text">Demo-Hinweis:</strong> In dieser Vorschau werden über die
          Formulare <em>keine</em> Daten übertragen oder gespeichert. Im Live-Betrieb werden die von
          Ihnen eingegebenen Daten zur Bearbeitung Ihrer Anfrage verarbeitet (Art. 6 Abs. 1 lit. b
          DSGVO).
        </p>

        <h2>4. Ihre Rechte</h2>
        <ul>
          <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
          <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
          <li>Recht auf Löschung (Art. 17 DSGVO)</li>
          <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Widerspruchsrecht (Art. 21 DSGVO)</li>
        </ul>

        <h2>5. Cookies & Tracking</h2>
        <p>
          Diese Konzept-Vorschau setzt keine Tracking-Cookies und bindet keine Analyse-Dienste ein.
          Eingebundene Karten (Google Maps) werden erst beim Aufruf der entsprechenden Seite
          geladen. [Im Live-Betrieb ggf. anzupassen — Platzhalter]
        </p>
      </LegalProse>
    </PageShell>
  );
}
