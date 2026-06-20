import type { LegalDocument } from "@/content/types";

// Extracted verbatim from app/impressum/page.tsx. Contact data confirmed correct.
// Phase 4 will render the page from this data and reconcile email/phone links.
export const impressum: LegalDocument = {
  title: "Impressum",
  subtitle: "Angaben gemäß § 5 DDG",
  updated: "Stand: Juni 2026",
  sections: [
    {
      heading: "Anbieterin",
      body: ["Jasmina Hubijar", "Fürstenwall 179", "40215 Düsseldorf", "Deutschland"],
    },
    {
      heading: "Kontakt",
      body: [
        "E-Mail: jasminahubijar@rocketmail.com",
        "Telefon: +49 1520 2650223",
      ],
    },
    {
      heading: "Verantwortlich für den Inhalt",
      body: [
        "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:",
        "Jasmina Hubijar, Fürstenwall 179, 40215 Düsseldorf",
      ],
    },
    {
      heading: "Steuerhinweis",
      body: [
        "Jasmina Hubijar ist Kleinunternehmerin im Sinne von § 19 UStG. Es wird keine Umsatzsteuer berechnet.",
      ],
    },
    {
      heading: "Online-Streitbeilegung",
      body: [
        "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/",
        "Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      ],
    },
    // TODO (legal review): With paid massage/bodywork now offered, confirm whether
    // any additional designation (e.g. Tätigkeitsbeschreibung / Aufsichtsbehörde)
    // belongs here. The Wellness disclaimer on /massagen positions the work as
    // non-medical; a professional should confirm this is sufficient.
  ],
};
