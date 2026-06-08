import type { Locale } from "./types";

export const locales: Locale[] = ["de", "en"];
export const defaultLocale: Locale = "de";

/** Static UI dictionary (chrome strings). Content comes from the restaurant config. */
export const dict = {
  de: {
    demoBanner: "Vorschau-Konzept für restaurant-demo — unverbindlich",
    nav: {
      home: "Start",
      menu: "Speisekarte",
      gallery: "Galerie",
      about: "Über uns",
      reservation: "Reservierung",
      contact: "Kontakt",
      reserve: "Reservieren",
    },
    hero: {
      menuCta: "Speisekarte ansehen",
      reserveCta: "Tisch reservieren",
      scroll: "Entdecken",
    },
    sections: {
      menuTitle: "Speisekarte",
      menuSubtitle: "Saisonal, regional, kompromisslos",
      galleryTitle: "Galerie",
      gallerySubtitle: "Augenblicke bei restaurant-demo",
      aboutTitle: "Unsere Geschichte",
      reservationTitle: "Reservierung",
      reservationSubtitle: "Wir freuen uns auf Ihren Besuch",
      hoursTitle: "Öffnungszeiten",
      locationTitle: "Anfahrt",
      reviewsTitle: "Stimmen unserer Gäste",
      contactTitle: "Kontakt",
      newsletterTitle: "Bleiben Sie in Verbindung",
      newsletterText: "Neue Menüs, Events und Weinabende — direkt in Ihr Postfach.",
    },
    reservation: {
      date: "Datum",
      time: "Uhrzeit",
      guests: "Personen",
      name: "Name",
      email: "E-Mail",
      phone: "Telefon",
      notes: "Anmerkungen (optional)",
      submit: "Reservierung anfragen",
      guest: "Person",
      guestsPlural: "Personen",
    },
    contact: {
      name: "Name",
      email: "E-Mail",
      message: "Nachricht",
      submit: "Nachricht senden",
      phoneLabel: "Telefon",
      emailLabel: "E-Mail",
      addressLabel: "Adresse",
    },
    newsletter: {
      placeholder: "Ihre E-Mail-Adresse",
      submit: "Abonnieren",
    },
    demoToast: {
      title: "Demo-Modus",
      body: "Dies ist eine Konzept-Vorschau. Das Formular ist noch nicht aktiv.",
    },
    directions: "Route planen",
    footer: {
      legal: "Rechtliches",
      impressum: "Impressum",
      datenschutz: "Datenschutz",
      rights: "Alle Rechte vorbehalten.",
      madeWith: "Konzept-Vorschau erstellt für restaurant-demo Erfurt.",
    },
    closed: "Geschlossen",
    backHome: "Zurück zur Startseite",
  },
  en: {
    demoBanner: "Preview concept for restaurant-demo — non-binding",
    nav: {
      home: "Home",
      menu: "Menu",
      gallery: "Gallery",
      about: "About",
      reservation: "Reservation",
      contact: "Contact",
      reserve: "Reserve",
    },
    hero: {
      menuCta: "View the menu",
      reserveCta: "Reserve a table",
      scroll: "Discover",
    },
    sections: {
      menuTitle: "Menu",
      menuSubtitle: "Seasonal, regional, uncompromising",
      galleryTitle: "Gallery",
      gallerySubtitle: "Moments at restaurant-demo",
      aboutTitle: "Our story",
      reservationTitle: "Reservation",
      reservationSubtitle: "We look forward to your visit",
      hoursTitle: "Opening hours",
      locationTitle: "Find us",
      reviewsTitle: "What our guests say",
      contactTitle: "Contact",
      newsletterTitle: "Stay in touch",
      newsletterText: "New menus, events and wine evenings — straight to your inbox.",
    },
    reservation: {
      date: "Date",
      time: "Time",
      guests: "Guests",
      name: "Name",
      email: "Email",
      phone: "Phone",
      notes: "Notes (optional)",
      submit: "Request reservation",
      guest: "guest",
      guestsPlural: "guests",
    },
    contact: {
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send message",
      phoneLabel: "Phone",
      emailLabel: "Email",
      addressLabel: "Address",
    },
    newsletter: {
      placeholder: "Your email address",
      submit: "Subscribe",
    },
    demoToast: {
      title: "Demo mode",
      body: "This is a concept preview. The form is not active yet.",
    },
    directions: "Get directions",
    footer: {
      legal: "Legal",
      impressum: "Imprint",
      datenschutz: "Privacy",
      rights: "All rights reserved.",
      madeWith: "Concept preview created for restaurant-demo Erfurt.",
    },
    closed: "Closed",
    backHome: "Back to home",
  },
} as const;

export type Dict = (typeof dict)["de"];

export function getDict(locale: Locale): Dict {
  return dict[locale];
}
