"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: "🪷",
    title: "Kleine Gruppen",
    desc: "Persönliche Betreuung",
  },
  {
    icon: "🌿",
    title: "Alle Level willkommen",
    desc: "Von Anfänger bis Erfahren",
  },
  {
    icon: "✨",
    title: "Authentisch",
    desc: "Mit Herz und Haltung",
  },
];

export default function Studio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="studio" className="bg-cream">
      {/* Full-width image with overlay and quote */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Image
          src="/images/studio-interior.jpg"
          alt="LULLABY Yoga Studio Innenraum Düsseldorf"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-cream/40" />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="text-center"
          >
            <p className="font-cormorant text-3xl md:text-5xl text-charcoal italic leading-relaxed">
              &bdquo;Ein Raum für dich.<br />
              Für Stille. Für Bewegung.&ldquo;
            </p>
          </motion.blockquote>
        </div>
      </div>

      {/* Feature columns */}
      <div ref={ref} className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-12 text-center">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              <span className="text-4xl mb-4 block">{f.icon}</span>
              <h3 className="font-cormorant text-2xl text-charcoal mb-2">{f.title}</h3>
              <p className="font-inter text-sm text-charcoal/60">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
