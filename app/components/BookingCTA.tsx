"use client";

import { motion } from "framer-motion";

const perks = [
  { label: "Echtzeit-Verfügbarkeit", icon: "🕊" },
  { label: "Sichere Online-Zahlung", icon: "✦" },
  { label: "Flexible Stornierung", icon: "✿" },
];

export default function BookingCTA() {
  return (
    <section className="bg-brand py-24 px-6 relative overflow-hidden">
      {/* Soft decorative circles */}
      <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/20 blur-3xl" aria-hidden />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" aria-hidden />

      <div className="max-w-3xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-inter text-xs tracking-[0.3em] text-charcoal/60 uppercase mb-4">
            Online buchen
          </p>
          <h2 className="font-cormorant text-4xl md:text-5xl text-charcoal mb-4">
            Bereit für deine <span className="italic">Praxis?</span>
          </h2>
          <p className="font-inter text-charcoal/70 mb-10 text-base max-w-xl mx-auto">
            Buche deine Klasse ganz einfach online über Eversports — alle
            Termine, Preise und Pakete auf einen Blick.
          </p>

          <a
            href="https://www.eversports.de/s/lullaby"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-charcoal text-cream font-inter text-sm font-medium px-10 py-4 rounded-full hover:bg-charcoal/80 transition-colors duration-300 tracking-wide"
          >
            Zur Buchung bei Eversports
            <span aria-hidden>↗</span>
          </a>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {perks.map((p) => (
              <li
                key={p.label}
                className="font-inter text-xs text-charcoal/70 flex items-center gap-2"
              >
                <span aria-hidden>{p.icon}</span>
                {p.label}
              </li>
            ))}
          </ul>

          <p className="mt-8 font-inter text-xs text-charcoal/50">
            ★ 5.0 — Bewertet auf Eversports
          </p>
        </motion.div>
      </div>
    </section>
  );
}
