"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const classes = [
  {
    id: 1,
    name: "Vinyasa Flow",
    image: "/images/mudra-orange.jpg",
    level: "Alle Level",
    duration: "60 Min",
    description: "Dynamische, atemgeführte Sequenzen, die Kraft und Leichtigkeit verbinden.",
  },
  {
    id: 2,
    name: "Yin Yoga",
    image: "/images/hero.jpg",
    level: "Alle Level",
    duration: "60–75 Min",
    description:
      "Tiefe Entspannung für Körper und Geist. Lang gehaltene Positionen lösen Spannungen und bringen dich zur Ruhe.",
  },
  {
    id: 3,
    name: "Yin & Yang",
    image: "/images/hands-moody.jpg",
    level: "Alle Level",
    duration: "60 Min",
    description:
      "Die perfekte Balance zwischen Aktivität und Stille. Dynamik trifft auf tiefe Entspannung.",
  },
  {
    id: 4,
    name: "Klang & Yoga",
    image: "/images/hero.jpg",
    level: "Alle Level",
    duration: "75 Min",
    description:
      "Klangschalen begleiten deine Praxis und lassen dich tief in Stille und Resonanz eintauchen.",
  },
  {
    id: 5,
    name: "1:1 Session",
    image: "/images/adjustment.jpg",
    level: "Individuell",
    duration: "60 Min",
    description:
      "Persönliche Begleitung, ganz auf dich zugeschnitten. Ideal für Einsteiger oder bei spezifischen Anliegen.",
  },
  {
    id: 6,
    name: "Workshops & Retreats",
    image: "/images/studio-pose.jpg",
    level: "Alle Level",
    duration: "Variiert",
    description:
      "Besondere Erlebnisse für besondere Momente. Tiefer eintauchen, weiter wachsen.",
  },
];

function ClassCard({ cls, index }: { cls: (typeof classes)[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={cls.image}
          alt={cls.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-charcoal font-inter text-xs tracking-wide px-3 py-1 rounded-full">
            {cls.level}
          </span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-cormorant text-2xl text-charcoal">{cls.name}</h3>
          <span className="font-inter text-xs text-charcoal/50 mt-1 ml-2 whitespace-nowrap">
            {cls.duration}
          </span>
        </div>
        <p className="font-inter text-sm text-charcoal/60 leading-relaxed flex-1">
          {cls.description}
        </p>
        <a
          href="https://www.eversports.de/s/lullaby"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1 font-inter text-sm text-terracotta hover:gap-2 transition-all duration-300"
        >
          Buchen →
        </a>
      </div>
    </motion.div>
  );
}

export default function Classes() {
  const headRef = useRef(null);
  const headInView = useInView(headRef, { once: true });

  return (
    <section id="classes" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-inter text-xs tracking-[0.3em] text-sage uppercase mb-4">
            Angebot
          </p>
          <h2 className="font-cormorant text-4xl md:text-5xl text-charcoal">
            Unsere <span className="italic">Klassen</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((cls, i) => (
            <ClassCard key={cls.id} cls={cls} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
