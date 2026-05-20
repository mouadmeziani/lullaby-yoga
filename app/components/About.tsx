"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <p className="font-inter text-xs tracking-[0.3em] text-sage uppercase mb-4">
              Über mich
            </p>
            <h2 className="font-cormorant text-4xl md:text-5xl text-charcoal leading-snug mb-8">
              Wer steckt hinter<br />
              <span className="italic">LULLABY?</span>
            </h2>

            {/* Botanical divider */}
            <div className="mb-8 text-sage/40 text-2xl">✦ · · ✦</div>

            <div className="font-inter text-charcoal/70 leading-relaxed space-y-5 text-base">
              <p>
                Ich bin Jasmina — Yogalehrerin, Gründerin von LULLABY und
                leidenschaftliche Begleiterin auf deinem Weg zu dir selbst.
                Im Januar 2025 habe ich meinen Traum verwirklicht und mein
                eigenes Studio im Herzen von Düsseldorf eröffnet.
              </p>
              <p>
                LULLABY ist mehr als ein Studio. Es ist ein Ort der Stille
                mitten im Alltag — ein Raum, in dem du ankommen, atmen und
                loslassen darfst. Der Name sagt alles: sanft, nährend,
                vertraut.
              </p>
              <p>
                Ich unterrichte Vinyasa, Yin Yoga und Klangarbeit — immer
                mit dem Fokus auf dein persönliches Erleben. Keine Leistung,
                keine Konkurrenz. Nur du, dein Atem und deine Matte.
              </p>
            </div>

            <a
              href="https://www.eversports.de/s/lullaby"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-10 bg-charcoal text-cream font-inter text-sm tracking-wide px-8 py-3.5 rounded-full hover:bg-charcoal/80 transition-colors duration-300"
            >
              Klassen entdecken →
            </a>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-[600px] rounded-2xl overflow-hidden">
              <Image
                src="/images/hands-nature.jpg"
                alt="Jasmina Hubijar - Gründerin von LULLABY Yoga Düsseldorf"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-brand/30 -z-10" />
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-sage/20 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
