import type { RestaurantConfig } from "@/lib/types";

/**
 * AURUM — fiktives Fine-Dining-Showcase für Erfurt (Thüringen).
 * Dies ist die einzige Datei (+ Bilder), die pro Restaurant getauscht wird.
 * Der restliche Code bleibt unverändert → Re-Skin in < 1 Stunde.
 */
export const aurum: RestaurantConfig = {
  slug: "aurum",

  brand: {
    name: "restaurant-demo",
    monogram: "AU",
    slogan: {
      de: "Fine Dining im Herzen von Erfurt",
      en: "Fine dining in the heart of Erfurt",
    },
    fontHeading: "var(--font-heading)",
    fontBody: "var(--font-body)",
    theme: {
      bg: "#0e0d0b",
      surface: "#161412",
      surfaceElevated: "#1e1b18",
      text: "#f3efe7",
      textMuted: "#a39c8e",
      accent: "#c9a24b",
      accentBright: "#e3c074",
      accentForeground: "#0e0d0b",
      border: "rgba(201,162,75,0.18)",
    },
  },

  contact: {
    street: "Fischmarkt 7",
    zip: "99084",
    city: "Erfurt",
    phone: "+49 361 1234567",
    email: "reservierung@aurum-erfurt.de",
    mapEmbedQuery: "Fischmarkt 7, 99084 Erfurt",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Fischmarkt+7,+99084+Erfurt",
    openingHours: [
      { day: { de: "Montag", en: "Monday" }, hours: "Geschlossen", closed: true },
      { day: { de: "Dienstag", en: "Tuesday" }, hours: "18:00 – 23:00" },
      { day: { de: "Mittwoch", en: "Wednesday" }, hours: "18:00 – 23:00" },
      { day: { de: "Donnerstag", en: "Thursday" }, hours: "18:00 – 23:00" },
      { day: { de: "Freitag", en: "Friday" }, hours: "18:00 – 00:00" },
      { day: { de: "Samstag", en: "Saturday" }, hours: "12:00 – 00:00" },
      { day: { de: "Sonntag", en: "Sunday" }, hours: "12:00 – 22:00" },
    ],
  },

  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    googleMaps: "https://maps.google.com",
  },

  features: {
    reservation: true,
    gallery: true,
    menuPdf: false,
    newsletter: true,
  },

  heroImage:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80",
  aboutImage:
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1400&q=80",

  menu: [
    {
      id: "aperitif",
      title: { de: "Aperitif & Amuse", en: "Aperitif & Amuse" },
      note: {
        de: "Zum Ankommen, mit einem Glas Champagner.",
        en: "To arrive, paired with a glass of champagne.",
      },
      items: [
        {
          name: { de: "Gruß aus der Küche", en: "Greeting from the kitchen" },
          description: {
            de: "Wechselnde Kreation des Küchenchefs, drei Gänge en miniature.",
            en: "The chef's changing creation, three courses en miniature.",
          },
          price: "18",
          tags: ["signature"],
        },
        {
          name: { de: "Austern Fine de Claire", en: "Fine de Claire oysters" },
          description: {
            de: "Bretagne, Schalotten-Mignonette, Yuzu.",
            en: "Brittany, shallot mignonette, yuzu.",
          },
          price: "4,50 / Stk.",
        },
      ],
    },
    {
      id: "vorspeisen",
      title: { de: "Vorspeisen", en: "Starters" },
      items: [
        {
          name: { de: "Thüringer Forelle", en: "Thuringian trout" },
          description: {
            de: "Gebeizt, Rote Bete, Meerrettich-Crème, Dill-Öl.",
            en: "Cured, beetroot, horseradish crème, dill oil.",
          },
          price: "22",
        },
        {
          name: { de: "Handgehobelter Trüffel", en: "Hand-shaved truffle" },
          description: {
            de: "Cremiges Eigelb, Kartoffel-Schaum, Périgord-Trüffel.",
            en: "Creamy yolk, potato foam, Périgord truffle.",
          },
          price: "34",
          tags: ["signature", "vegetarisch"],
        },
        {
          name: { de: "Geschmorte Rote Bete", en: "Braised beetroot" },
          description: {
            de: "Ziegenfrischkäse, karamellisierte Walnuss, Aceto.",
            en: "Goat cheese, caramelised walnut, aceto.",
          },
          price: "19",
          tags: ["vegetarisch"],
        },
      ],
    },
    {
      id: "hauptgang",
      title: { de: "Hauptgänge", en: "Main courses" },
      items: [
        {
          name: { de: "Reh aus dem Thüringer Wald", en: "Venison from the Thuringian Forest" },
          description: {
            de: "Rücken & Praline, Wirsing, Quitte, Wacholderjus.",
            en: "Loin & praline, savoy cabbage, quince, juniper jus.",
          },
          price: "42",
          tags: ["signature"],
        },
        {
          name: { de: "Steinbutt", en: "Turbot" },
          description: {
            de: "Champagner-Beurre-blanc, Lauch, Imperial-Kaviar.",
            en: "Champagne beurre blanc, leek, imperial caviar.",
          },
          price: "46",
        },
        {
          name: { de: "Sellerie aus dem Ofen", en: "Oven-roasted celeriac" },
          description: {
            de: "Im Ganzen gegart, Trüffeljus, geröstete Haselnuss.",
            en: "Whole-roasted, truffle jus, toasted hazelnut.",
          },
          price: "32",
          tags: ["vegan"],
        },
      ],
    },
    {
      id: "dessert",
      title: { de: "Dessert", en: "Dessert" },
      items: [
        {
          name: { de: "Valrhona-Schokolade", en: "Valrhona chocolate" },
          description: {
            de: "Grand Cru 70 %, Sauerkirsche, Crème fraîche.",
            en: "Grand Cru 70%, sour cherry, crème fraîche.",
          },
          price: "16",
        },
        {
          name: { de: "Thüringer Apfel", en: "Thuringian apple" },
          description: {
            de: "Tarte Tatin, Calvados-Eis, Karamell.",
            en: "Tarte Tatin, calvados ice cream, caramel.",
          },
          price: "15",
        },
      ],
    },
    {
      id: "menue",
      title: { de: "Menü", en: "Tasting menu" },
      note: {
        de: "Unser Küchenchef komponiert für den ganzen Tisch.",
        en: "Our chef composes for the entire table.",
      },
      items: [
        {
          name: { de: "Menü restaurant-demo — 5 Gänge", en: "restaurant-demo menu — 5 courses" },
          description: {
            de: "Das Beste der Saison, optional mit Weinbegleitung (+ 65).",
            en: "The best of the season, optional wine pairing (+ 65).",
          },
          price: "129",
          tags: ["signature"],
        },
        {
          name: { de: "Menü restaurant-demo — 7 Gänge", en: "restaurant-demo menu — 7 courses" },
          description: {
            de: "Die große Reise, optional mit Weinbegleitung (+ 85).",
            en: "The grand journey, optional wine pairing (+ 85).",
          },
          price: "169",
          tags: ["signature"],
        },
      ],
    },
  ],

  gallery: [
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
      alt: { de: "Eleganter Speisesaal bei Kerzenlicht", en: "Elegant dining room by candlelight" },
      span: "wide",
    },
    {
      src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
      alt: { de: "Kunstvoll angerichteter Gang", en: "Artfully plated course" },
      span: "tall",
    },
    {
      src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80",
      alt: { de: "Frische saisonale Zutaten", en: "Fresh seasonal ingredients" },
    },
    {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
      alt: { de: "Sommelier am Weinregal", en: "Sommelier at the wine rack" },
    },
    {
      src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1400&q=80",
      alt: { de: "Dessertkomposition", en: "Dessert composition" },
      span: "wide",
    },
    {
      src: "https://images.unsplash.com/photo-1502301197179-65228ab57f78?auto=format&fit=crop&w=900&q=80",
      alt: { de: "Gedeckter Tisch mit Kristallgläsern", en: "Set table with crystal glasses" },
      span: "tall",
    },
  ],

  reviews: [
    {
      author: "Katharina M.",
      rating: 5,
      text: {
        de: "Ein Abend wie eine kleine Reise. Jeder Gang durchdacht, der Service aufmerksam ohne aufdringlich zu sein.",
        en: "An evening like a small journey. Every course considered, the service attentive without being intrusive.",
      },
      source: "Google",
    },
    {
      author: "Daniel R.",
      rating: 5,
      text: {
        de: "Das beste Reh, das ich seit Jahren gegessen habe. Weinbegleitung absolut empfehlenswert.",
        en: "The best venison I've had in years. The wine pairing is absolutely worth it.",
      },
      source: "Google",
    },
    {
      author: "Sophie L.",
      rating: 5,
      text: {
        de: "Stilvolles Ambiente mitten in Erfurt. Perfekt für besondere Anlässe.",
        en: "Stylish ambience right in the centre of Erfurt. Perfect for special occasions.",
      },
      source: "TripAdvisor",
    },
  ],
};

export default aurum;
