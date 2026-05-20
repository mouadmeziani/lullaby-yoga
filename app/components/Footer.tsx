import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Navigation */}
          <div>
            <h4 className="font-inter text-xs tracking-[0.25em] text-cream/40 uppercase mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "#classes", label: "Klassen" },
                { href: "#gallery", label: "Galerie" },
                { href: "#contact", label: "Kontakt" },
                {
                  href: "https://www.eversports.de/s/lullaby",
                  label: "Buchen",
                  external: true,
                },
              ].map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-inter text-sm text-cream/60 hover:text-cream transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="font-inter text-sm text-cream/60 hover:text-cream transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="font-inter text-xs tracking-[0.25em] text-cream/40 uppercase mb-6">
              Kontakt
            </h4>
            <address className="not-italic space-y-3">
              <p className="font-inter text-sm text-cream/60">
                Fürstenwall 179<br />
                40215 Düsseldorf
              </p>
              <a
                href="https://www.instagram.com/lullaby_duesseldorf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter text-sm text-cream/60 hover:text-cream transition-colors block"
              >
                @lullaby_duesseldorf
              </a>
              <a
                href="https://maps.app.goo.gl/vXTqEhqDdbwguDUK6"
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter text-sm text-cream/60 hover:text-cream transition-colors block"
              >
                Auf Google Maps →
              </a>
            </address>
          </div>

          {/* Rechtliches */}
          <div>
            <h4 className="font-inter text-xs tracking-[0.25em] text-cream/40 uppercase mb-6">
              Rechtliches
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/impressum"
                  className="font-inter text-sm text-cream/60 hover:text-cream transition-colors"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="font-inter text-sm text-cream/60 hover:text-cream transition-colors"
                >
                  Datenschutzerklärung
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="bg-cream rounded-full p-2 w-16 h-16 flex items-center justify-center">
            <div className="relative w-12 h-12">
              <Image
                src="/images/logo.png"
                alt="LULLABY"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
          </div>
          <p className="font-inter text-xs text-cream/40 text-center">
            © {new Date().getFullYear()} LULLABY · Jasmina Hubijar · Düsseldorf
          </p>
        </div>
      </div>
    </footer>
  );
}
