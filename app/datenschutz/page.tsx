import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung · LULLABY Yoga Düsseldorf",
};

export default function Datenschutz() {
  return (
    <div className="min-h-screen bg-cream pt-32 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-inter text-sm text-charcoal/50 hover:text-charcoal transition-colors mb-12"
        >
          ← Zurück zur Startseite
        </Link>

        <h1 className="font-cormorant text-5xl text-charcoal mb-2">
          Datenschutzerklärung
        </h1>
        <p className="font-inter text-sm text-charcoal/50 mb-12">Stand: Mai 2026</p>

        <div className="space-y-10 font-inter text-sm text-charcoal/80 leading-relaxed">
          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">
              1. Verantwortliche
            </h2>
            <address className="not-italic">
              Jasmina Hubijar<br />
              Fürstenwall 179<br />
              40215 Düsseldorf<br />
              E-Mail:{" "}
              <a
                href="mailto:jasminahubijar@rocketmail.com"
                className="underline hover:text-charcoal transition-colors"
              >
                jasminahubijar@rocketmail.com
              </a>
            </address>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">
              2. Erhobene Daten &amp; Zweck
            </h2>
            <p>Diese Website erhebt folgende personenbezogene Daten:</p>
            <ul className="mt-3 space-y-3 list-disc list-inside">
              <li>
                <strong>Kontaktformular:</strong> Name, E-Mail-Adresse, Nachricht
                <br />
                <span className="ml-5 block mt-1">
                  Zweck: Beantwortung von Anfragen
                  <br />
                  Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse)
                  <br />
                  Speicherdauer: Bis zur Erledigung der Anfrage, max. 3 Jahre
                </span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">3. Hosting</h2>
            <p>Diese Website wird gehostet bei:</p>
            <p className="mt-2">
              Vercel Inc., 340 Pine Street Suite 701, San Francisco, CA 94104, USA
            </p>
            <p className="mt-3">
              Es besteht ein Data Processing Agreement (DPA) mit Vercel. Bei Aufruf der
              Website werden Server-Logfiles gespeichert (IP-Adresse, Browsertyp,
              Datum/Uhrzeit) — automatisch durch den Hoster, ohne unser Zutun.
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">4. Cookies</h2>
            <p>
              Diese Website verwendet ausschließlich technisch notwendige Cookies
              (z. B. zur Speicherung deiner Cookie-Einwilligung). Es werden keine
              Tracking- oder Analyse-Cookies eingesetzt.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">
              5. Externe Dienste
            </h2>
            <ul className="space-y-4">
              <li>
                <strong>Eversports (eversports.de):</strong> Beim Klick auf
                Buchungslinks wirst du zu Eversports weitergeleitet. Es gelten die
                Datenschutzbestimmungen von Eversports:{" "}
                <a
                  href="https://www.eversports.de/datenschutz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-charcoal transition-colors"
                >
                  eversports.de/datenschutz
                </a>
              </li>
              <li>
                <strong>Google Fonts:</strong> Diese Website lädt Schriftarten lokal
                (nicht von Google-Servern). Es findet keine Datenübertragung an
                Google statt.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">
              6. Deine Rechte (Art. 15–21 DSGVO)
            </h2>
            <p>Du hast das Recht auf:</p>
            <ul className="mt-3 space-y-1 list-disc list-inside">
              <li>Auskunft über deine gespeicherten Daten</li>
              <li>Berichtigung unrichtiger Daten</li>
              <li>Löschung deiner Daten</li>
              <li>Einschränkung der Verarbeitung</li>
              <li>Widerspruch gegen die Verarbeitung</li>
              <li>Datenübertragbarkeit</li>
            </ul>
            <p className="mt-3">
              Zur Ausübung deiner Rechte wende dich an:{" "}
              <a
                href="mailto:jasminahubijar@rocketmail.com"
                className="underline hover:text-charcoal transition-colors"
              >
                jasminahubijar@rocketmail.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">
              7. Beschwerderecht
            </h2>
            <p>
              Du hast das Recht, dich bei einer Datenschutzaufsichtsbehörde zu
              beschweren. Zuständig für NRW:
            </p>
            <address className="not-italic mt-3">
              Landesbeauftragte für Datenschutz und Informationsfreiheit NRW<br />
              Postfach 20 04 44<br />
              40102 Düsseldorf<br />
              <a
                href="https://www.ldi.nrw.de"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-charcoal transition-colors"
              >
                www.ldi.nrw.de
              </a>
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}
