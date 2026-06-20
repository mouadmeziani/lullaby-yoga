import type { LegalDocument } from "@/content/types";

// Extracted verbatim from app/datenschutz/page.tsx.
// Phase 4 will render the page from this data and reconcile inline links.
export const datenschutz: LegalDocument = {
  title: "Datenschutzerklärung",
  updated: "Stand: Juni 2026",
  sections: [
    {
      heading: "1. Verantwortliche",
      body: [
        "Jasmina Hubijar, Fürstenwall 179, 40215 Düsseldorf",
        "E-Mail: jasminahubijar@rocketmail.com",
      ],
    },
    {
      heading: "2. Erhobene Daten & Zweck",
      body: ["Diese Website erhebt folgende personenbezogene Daten:"],
      list: [
        "Kontaktformular: Name, E-Mail-Adresse, Nachricht. Zweck: Beantwortung von Anfragen. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse). Speicherdauer: bis zur Erledigung der Anfrage, max. 3 Jahre.",
      ],
    },
    {
      heading: "3. Hosting",
      body: [
        "Diese Website wird gehostet bei: Vercel Inc., 340 Pine Street Suite 701, San Francisco, CA 94104, USA.",
        "Es besteht ein Data Processing Agreement (DPA) mit Vercel. Bei Aufruf der Website werden Server-Logfiles gespeichert (IP-Adresse, Browsertyp, Datum/Uhrzeit) — automatisch durch den Hoster. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.",
      ],
    },
    {
      heading: "4. Cookies",
      body: [
        "Diese Website verwendet ausschließlich technisch notwendige Cookies (z. B. zur Speicherung deiner Cookie-Einwilligung). Es werden keine Tracking- oder Analyse-Cookies eingesetzt.",
      ],
    },
    {
      heading: "5. Externe Dienste",
      list: [
        "Eversports (eversports.de): Beim Klick auf Buchungslinks wirst du zu Eversports weitergeleitet. Es gelten die Datenschutzbestimmungen von Eversports: https://www.eversports.de/datenschutz",
        "Google Fonts: Diese Website lädt Schriftarten lokal (nicht von Google-Servern). Es findet keine Datenübertragung an Google statt.",
      ],
    },
    {
      heading: "6. Deine Rechte (Art. 15–21 DSGVO)",
      body: ["Du hast das Recht auf:"],
      list: [
        "Auskunft über deine gespeicherten Daten",
        "Berichtigung unrichtiger Daten",
        "Löschung deiner Daten",
        "Einschränkung der Verarbeitung",
        "Widerspruch gegen die Verarbeitung",
        "Datenübertragbarkeit",
      ],
    },
    {
      heading: "7. Beschwerderecht",
      body: [
        "Du hast das Recht, dich bei einer Datenschutzaufsichtsbehörde zu beschweren. Zuständig für NRW:",
        "Landesbeauftragte für Datenschutz und Informationsfreiheit NRW, Postfach 20 04 44, 40102 Düsseldorf, www.ldi.nrw.de",
      ],
    },
    // TODO (Phase 4 / legal review): the contact form currently uses a mailto:
    // link, so the site itself stores nothing — the "Speicherdauer max. 3 Jahre"
    // wording describes Jasmina's mailbox, not server storage. If massage/rental
    // enquiries are handled by email too, this section already covers them; if a
    // real server-side form or booking backend is added later, revisit §2 and §3.
  ],
};
