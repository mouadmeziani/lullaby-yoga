import type { HeroContent } from "@/content/types";

// Source: LULLABY.docx (headline). Eversports stays the booking destination.
export const heroContent: HeroContent = {
  eyebrow: "Düsseldorf",
  title: "LULLABY",
  tagline:
    "Praxisorientierte Kurse und achtsame Berührung zur Beruhigung des Nervensystems und zur Förderung von Selbstregulation und Ruhe.",
  ctas: [
    {
      label: "Jetzt buchen",
      href: "https://www.eversports.de/s/lullaby",
      external: true,
    },
    { label: "Mehr erfahren", href: "#about" },
  ],
  image: {
    src: "/images/hero/studio-raum.jpg",
    alt: "Ruhiger Yoga- und Körperarbeit-Raum im LULLABY Studio Düsseldorf",
    title: "LULLABY · Yoga & Körperarbeit in Düsseldorf",
  },
};
