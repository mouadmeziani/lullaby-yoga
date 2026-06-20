import type { LegalDocument } from "@/content/types";

// ⚠️ DRAFT SCAFFOLD — NOT LEGALLY REVIEWED. DO NOT PUBLISH AS-IS.
//
// The massage offering ("Körperarbeit Massage Angebot.docx") states:
//   "Mit deiner Buchung stimmst du meinen AGB zu. [AGB ansehen]"
// ...but no AGB text was provided. This file exists so the /agb route the
// massage page links to is not a dead end, and to give Jasmina a concrete
// structure to fill in (ideally with a lawyer / IHK template).
//
// Each section below is a PLACEHOLDER prompt, not finished terms.
export const agb: LegalDocument = {
  title: "Allgemeine Geschäftsbedingungen",
  subtitle: "Entwurf — bitte vor Veröffentlichung rechtlich prüfen lassen",
  updated: "Stand: Entwurf (unveröffentlicht)",
  sections: [
    {
      heading: "1. Geltungsbereich",
      body: [
        "PLATZHALTER: Diese AGB gelten für alle Buchungen von Kursen, Körperarbeit/Massagen und Raummieten bei Jasmina Hubijar, LULLABY, Fürstenwall 179, 40215 Düsseldorf.",
      ],
    },
    {
      heading: "2. Leistungen & Wellness-Hinweis",
      body: [
        "Die angebotene Körperarbeit und Massagen sind Angebote zur Entspannung und zum Wohlbefinden (Wellness). Sie verstehen sich nicht als medizinische oder therapeutische Behandlung und ersetzen keine ärztliche oder heilkundliche Begleitung. Es werden keine Heilversprechen gegeben.",
      ],
    },
    {
      heading: "3. Buchung & Bezahlung",
      body: [
        "PLATZHALTER: Buchungen erfolgen aktuell über Eversports bzw. auf Anfrage per E-Mail. Zahlungsmodalitäten ergänzen.",
      ],
    },
    {
      heading: "4. Stornierung & Ausfallregelung",
      body: [
        "PLATZHALTER: Fristen für kostenlose Stornierung, Ausfallhonorar bei kurzfristiger Absage o. Ä. festlegen.",
      ],
    },
    {
      heading: "5. Gesundheitliche Hinweise & Eigenverantwortung",
      body: [
        "PLATZHALTER: Hinweis auf Mitteilungspflicht relevanter gesundheitlicher Umstände und Teilnahme auf eigene Verantwortung.",
      ],
    },
    {
      heading: "6. Haftung",
      body: ["PLATZHALTER: Haftungsregelung ergänzen."],
    },
    {
      heading: "7. Schlussbestimmungen",
      body: ["PLATZHALTER: Gerichtsstand, salvatorische Klausel etc."],
    },
  ],
};
