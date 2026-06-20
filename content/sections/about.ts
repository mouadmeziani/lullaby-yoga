import type { AboutContent } from "@/content/types";

// Source: LULLABY.docx, "Über Lullaby" (space-focused copy — verbatim).
// NOTE: the docs contain no personal bio of Jasmina. Decision (this session):
// use the provided space copy here. A short personal bio is still MISSING and
// is logged in STATUS-PHASE-1.md → "Was fehlt".
export const aboutContent: AboutContent = {
  eyebrow: "Über Lullaby",
  title: "Ein Raum zum Ankommen",
  paragraphs: [
    "Lullaby ist ein Raum im Herzen von Düsseldorf mit warmer, wohnlicher Atmosphäre und körper- und praxisorientierten Entspannungs- und Regulationsangeboten, die dich dazu einladen, innezuhalten und im Moment anzukommen.",
    "Inmitten von Reizüberflutung, Druck, Kampf und einem Alltag, der oft vom Funktionieren geprägt ist, entsteht hier Raum, innerlich einen Schritt zurückzutreten, dich dir selbst liebevoll zuzuwenden und bewusster wahrzunehmen, was in dir gesehen werden möchte.",
    "Die Angebote im Lullaby dürfen dich dabei unterstützen, auf achtsame Weise auf Tuchfühlung mit deinem Inneren zu gehen, um die Sprache deines Nervensystems besser zu verstehen und sie zu entschlüsseln. Dabei geht es nicht darum, etwas wegzumachen oder zu reparieren, sondern um mehr Präsenz, Ruhe und ein tieferes Verständnis für deine eigenen Stressmuster.",
    "Dein Körper trägt bereits eine natürliche Fähigkeit zu Regeneration, Resilienz und Selbstheilung in sich. In diesem Raum bist du von Herzen eingeladen, dieses Potenzial wiederzuentdecken und den Ort in dir zu finden, der sich sicher, ruhig und lebendig anfühlt.",
  ],
  cta: {
    label: "Angebote entdecken",
    href: "#classes",
  },
  image: {
    // Phase 2: replace with optimized export (candidate: Ich.jpeg portrait or lullaraum room).
    src: "/images/hands-nature.jpg",
    alt: "Warme, wohnliche Atmosphäre im LULLABY Raum in Düsseldorf",
    title: "Über LULLABY · Raum für Regulation und Ruhe",
  },
};
