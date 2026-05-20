"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Zwei Frauen in Savasana im Lullaby Yoga Studio"
        fill
        sizes="100vw"
        className="object-cover object-center"
        priority
      />
      {/* Warm cream overlay — light per brand spec */}
      <div className="absolute inset-0 bg-cream/20" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-inter text-sm tracking-[0.3em] text-charcoal/70 uppercase mb-6"
        >
          Düsseldorf
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-cormorant text-6xl md:text-8xl text-charcoal leading-tight mb-4"
        >
          Willkommen bei<br />
          <span className="italic">LULLABY</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-inter text-sm md:text-base tracking-[0.25em] text-charcoal/60 uppercase mb-12"
        >
          Yoga · Bewegung · Gemeinschaft · Düsseldorf
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="https://www.eversports.de/s/lullaby"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand text-charcoal font-inter text-sm font-medium px-8 py-3.5 rounded-full hover:bg-brand/80 transition-colors duration-300 tracking-wide"
          >
            Jetzt buchen
          </a>
          <a
            href="#about"
            className="border border-charcoal/30 text-charcoal font-inter text-sm font-medium px-8 py-3.5 rounded-full hover:bg-charcoal/5 transition-colors duration-300 tracking-wide"
          >
            Mehr erfahren
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-inter text-xs tracking-widest text-charcoal/40 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-8 bg-charcoal/30"
        />
      </motion.div>
    </section>
  );
}
