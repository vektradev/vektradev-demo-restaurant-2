"use client";

import { MapPin, Navigation } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { restaurant } from "@/lib/config";
import { Reveal } from "@/components/ui/Reveal";

export function Location() {
  const { t } = useLocale();
  const { contact } = restaurant;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    contact.mapEmbedQuery
  )}&output=embed`;

  return (
    <Reveal className="overflow-hidden rounded-xl border border-border bg-surface-elevated/60">
      <div className="relative h-64 w-full grayscale-[0.4]">
        <iframe
          title={t.sections.locationTitle}
          src={mapSrc}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex flex-col gap-4 p-8">
        <div className="flex items-start gap-3">
          <MapPin size={18} className="mt-1 shrink-0 text-accent" />
          <div>
            <h3 className="font-heading text-2xl text-text">{t.sections.locationTitle}</h3>
            <p className="mt-1 text-sm text-text-muted">
              {contact.street}
              <br />
              {contact.zip} {contact.city}
            </p>
          </div>
        </div>
        <a
          href={contact.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-accent transition-colors hover:text-accent-bright"
        >
          <Navigation size={15} />
          {t.directions}
        </a>
      </div>
    </Reveal>
  );
}
