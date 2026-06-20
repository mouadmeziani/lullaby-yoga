import type { StudioContent } from "@/content/types";

// Source: Lullaby Mieten.docx (space description) + LULLABY.docx (atmosphere).
// Quote and features are drawn faithfully from the provided space copy; they
// replace the earlier generic features (Kleine Gruppen / Alle Level / Authentisch).
export const studioContent: StudioContent = {
  quote: {
    text: "Ein Ort zum Ankommen, Wohlfühlen und Entfalten.",
  },
  features: [
    {
      icon: "🏡",
      title: "Wohnzimmer-Feeling",
      description: "Warme, wohnliche Atmosphäre auf ca. 30 m².",
    },
    {
      icon: "🌿",
      title: "Mitten in Düsseldorf",
      description: "Zentral in der Friedrichstadt, sehr gut mit dem ÖPNV erreichbar.",
    },
    {
      icon: "♿",
      title: "Barrierefreier Zugang",
      description: "Ein Raum, der für alle gut zugänglich ist.",
    },
  ],
  image: {
    // Phase 2: replace with optimized studio export (candidate: lullaraum.JPG).
    src: "/images/studio-interior.jpg",
    alt: "Wohnlicher Innenraum des LULLABY Studios in der Düsseldorfer Friedrichstadt",
    title: "LULLABY Studio · Friedrichstadt Düsseldorf",
  },
};
