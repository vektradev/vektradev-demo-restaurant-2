"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { restaurant } from "@/lib/config";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import { OpeningHours } from "./OpeningHours";
import { Location } from "./Location";

export function ContactSection() {
  const { t } = useLocale();
  const { contact } = restaurant;

  return (
    <section id="contact" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 flex justify-center">
          <SectionHeading eyebrow="Kontakt" title={t.sections.contactTitle} />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* left: contact details + form */}
          <Reveal className="flex flex-col gap-8 rounded-2xl border border-border bg-surface-elevated/40 p-8">
            <div className="grid gap-5 sm:grid-cols-3">
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="flex flex-col gap-2 text-sm"
              >
                <Phone size={16} className="text-accent" />
                <span className="text-xs uppercase tracking-widest text-text-muted">
                  {t.contact.phoneLabel}
                </span>
                <span className="text-text">{contact.phone}</span>
              </a>
              <a href={`mailto:${contact.email}`} className="flex flex-col gap-2 text-sm">
                <Mail size={16} className="text-accent" />
                <span className="text-xs uppercase tracking-widest text-text-muted">
                  {t.contact.emailLabel}
                </span>
                <span className="break-all text-text">{contact.email}</span>
              </a>
              <div className="flex flex-col gap-2 text-sm">
                <MapPin size={16} className="text-accent" />
                <span className="text-xs uppercase tracking-widest text-text-muted">
                  {t.contact.addressLabel}
                </span>
                <span className="text-text">
                  {contact.street}, {contact.zip} {contact.city}
                </span>
              </div>
            </div>
            <ContactForm />
          </Reveal>

          {/* right: hours + map */}
          <div className="flex flex-col gap-8">
            <OpeningHours />
            <Location />
          </div>
        </div>
      </div>
    </section>
  );
}
