"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Instagram, Facebook, MapPin } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { restaurant } from "@/lib/config";
import { useDemoToast } from "@/components/ui/DemoToast";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export function Footer() {
  const { t, locale } = useLocale();
  const { brand, social, contact, features } = restaurant;
  const { notifyDemo } = useDemoToast();
  const [email, setEmail] = useState("");

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setEmail("");
    notifyDemo();
  };

  return (
    <footer className="border-t border-border bg-bg">
      {features.newsletter && (
        <div className="border-b border-border">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-16 text-center sm:px-8">
            <span className="eyebrow">Newsletter</span>
            <h3 className="font-heading text-3xl font-light text-text sm:text-4xl">
              {t.sections.newsletterTitle}
            </h3>
            <p className="max-w-md text-sm text-text-muted">{t.sections.newsletterText}</p>
            <form onSubmit={onSubscribe} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.newsletter.placeholder}
                className="flex-1 rounded-full border border-border bg-surface px-5 py-3 text-sm text-text placeholder:text-text-muted/60 outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-bright"
              >
                {t.newsletter.submit}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <span className="font-heading text-2xl tracking-[0.3em] text-text">{brand.name}</span>
          <p className="text-sm text-text-muted">{brand.slogan[locale]}</p>
          <div className="mt-2 flex gap-4 text-text-muted">
            {social.instagram && (
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="transition-colors hover:text-accent">
                <Instagram size={18} />
              </a>
            )}
            {social.facebook && (
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="transition-colors hover:text-accent">
                <Facebook size={18} />
              </a>
            )}
            {social.googleMaps && (
              <a href={social.googleMaps} target="_blank" rel="noopener noreferrer" aria-label="Google Maps" className="transition-colors hover:text-accent">
                <MapPin size={18} />
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <span className="text-xs uppercase tracking-widest text-accent">{t.nav.menu}</span>
          <Link href="/menu" className="text-text-muted transition-colors hover:text-text">{t.nav.menu}</Link>
          <Link href="/gallery" className="text-text-muted transition-colors hover:text-text">{t.nav.gallery}</Link>
          <Link href="/#about" className="text-text-muted transition-colors hover:text-text">{t.nav.about}</Link>
          <Link href="/reservation" className="text-text-muted transition-colors hover:text-text">{t.nav.reservation}</Link>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <span className="text-xs uppercase tracking-widest text-accent">{t.footer.legal}</span>
          <Link href="/impressum" className="text-text-muted transition-colors hover:text-text">{t.footer.impressum}</Link>
          <Link href="/datenschutz" className="text-text-muted transition-colors hover:text-text">{t.footer.datenschutz}</Link>
          <Link href="/preview" className="text-text-muted transition-colors hover:text-text">Before / After</Link>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <span className="text-xs uppercase tracking-widest text-accent">{t.contact.addressLabel}</span>
          <p className="text-text-muted">
            {contact.street}
            <br />
            {contact.zip} {contact.city}
          </p>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="text-text-muted transition-colors hover:text-text">
            {contact.phone}
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-text-muted sm:flex-row sm:px-8">
          <span>
            © 2026 {brand.name}. {t.footer.rights}
          </span>
          <span className="text-text-muted/70">{t.footer.madeWith}</span>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
