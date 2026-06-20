import type { CTA } from "@/content/types";

// Navigation is content-driven too, so links live in one place.
// Homepage sections use "/#id" so they resolve correctly from sub-pages as well.
export const navigation: {
  primary: CTA[];
  cta: CTA;
  footer: { navigation: CTA[]; legal: CTA[] };
} = {
  primary: [
    { href: "/#about", label: "Über" },
    { href: "/#classes", label: "Kurse" },
    { href: "/massagen", label: "Massagen" },
    { href: "/raum-mieten", label: "Raum mieten" },
    { href: "/#contact", label: "Kontakt" },
  ],
  cta: {
    label: "Jetzt buchen",
    href: "https://www.eversports.de/s/lullaby",
    external: true,
  },
  footer: {
    navigation: [
      { href: "/", label: "Home" },
      { href: "/#classes", label: "Kurse" },
      { href: "/massagen", label: "Massagen" },
      { href: "/raum-mieten", label: "Raum mieten" },
      { href: "/#gallery", label: "Galerie" },
      { href: "/#contact", label: "Kontakt" },
      { href: "https://www.eversports.de/s/lullaby", label: "Buchen", external: true },
    ],
    legal: [
      { href: "/impressum", label: "Impressum" },
      { href: "/datenschutz", label: "Datenschutzerklärung" },
      { href: "/agb", label: "AGB" },
    ],
  },
};
