import type { SiteMetadata } from "@/content/types";

// Site-wide SEO / social metadata.
// Updated to the new positioning: nervous-system regulation, trauma-sensitive
// yoga and Körperarbeit/Massage (the old "Vinyasa/Klangarbeit" framing is gone).
// NOTE: not yet wired into app/layout.tsx — that swap happens in Phase 3.

export const siteMetadata: SiteMetadata = {
  siteName: "LULLABY",
  titleDefault: "LULLABY · Yoga & Körperarbeit Düsseldorf",
  titleTemplate: "%s · LULLABY",
  description:
    "LULLABY ist ein Raum im Herzen von Düsseldorf für Yoga, achtsame Berührung und Körperarbeit. Praxisorientierte Kurse zur Beruhigung des Nervensystems, traumasensibles Yoga, Yin Yoga und Massagen mit Jasmina Hubijar.",
  keywords: [
    "Yoga Düsseldorf",
    "Yin Yoga Düsseldorf",
    "traumasensibles Yoga Düsseldorf",
    "Körperarbeit Düsseldorf",
    "Massage Düsseldorf",
    "Thai Yoga Düsseldorf",
    "Nervensystem Regulation",
    "Selbstregulation",
    "achtsame Berührung",
    "Jasmina Hubijar",
    "LULLABY",
    "Yoga Friedrichstadt",
    "Raum mieten Düsseldorf",
  ],
  locale: "de_DE",
  url: "https://lullaby-duesseldorf.de",
  ogImage: {
    // Phase 2 will replace with an optimized new hero export.
    src: "/images/hero.jpg",
    alt: "LULLABY · Yoga & Körperarbeit Studio in Düsseldorf",
    title: "LULLABY Yoga & Körperarbeit Düsseldorf",
  },
};
