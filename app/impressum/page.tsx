import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum · LULLABY Yoga Düsseldorf",
};

export default function Impressum() {
  return (
    <div className="min-h-screen bg-cream pt-32 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-inter text-sm text-charcoal/50 hover:text-charcoal transition-colors mb-12"
        >
          ← Zurück zur Startseite
        </Link>

        <h1 className="font-cormorant text-5xl text-charcoal mb-2">Impressum</h1>
        <p className="font-inter text-sm text-charcoal/50 mb-12">
          Angaben gemäß § 5 DDG
        </p>

        <div className="space-y-10 font-inter text-sm text-charcoal/80 leading-relaxed">
          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">Anbieterin</h2>
            <address className="not-italic">
              Jasmina Hubijar<br />
              Fürstenwall 179<br />
              40215 Düsseldorf<br />
              Deutschland
            </address>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">Kontakt</h2>
            <p>
              E-Mail:{" "}
              <a
                href="mailto:jasminahubijar@rocketmail.com"
                className="underline hover:text-charcoal transition-colors"
              >
                jasminahubijar@rocketmail.com
              </a>
              <br />
              Telefon:{" "}
              <a
                href="tel:+4915202650223"
                className="underline hover:text-charcoal transition-colors"
              >
                +49 1520 2650223
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">
              Verantwortlich für den Inhalt
            </h2>
            <p>
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:
            </p>
            <address className="not-italic mt-2">
              Jasmina Hubijar<br />
              Fürstenwall 179<br />
              40215 Düsseldorf
            </address>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">Steuerhinweis</h2>
            <p>
              Jasmina Hubijar ist Kleinunternehmerin im Sinne von § 19 UStG.
              Es wird keine Umsatzsteuer berechnet.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-2xl text-charcoal mb-3">
              Online-Streitbeilegung
            </h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-charcoal transition-colors"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
            <p className="mt-3">
              Wir sind nicht verpflichtet und nicht bereit, an einem
              Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
