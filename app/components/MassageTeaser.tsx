"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { massageContent as c } from "@/content/sections/massage";

// Homepage teaser for the Körperarbeit/Massage offering — links through to the
// full /massagen page (the revenue core gets visible placement on the home page).
export default function MassageTeaser() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="massage" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative order-2 md:order-1"
          >
            <div className="relative h-[600px] rounded-2xl overflow-hidden">
              <Image
                src={c.image.src}
                alt={c.image.alt}
                title={c.image.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-terracotta/15 -z-10" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="order-1 md:order-2"
          >
            <p className="font-inter text-xs tracking-[0.3em] text-sage uppercase mb-4">
              {c.eyebrow}
            </p>
            <h2 className="font-cormorant text-4xl md:text-5xl text-charcoal leading-snug mb-8">
              <span className="italic">{c.title}</span>
            </h2>
            <div className="mb-8 text-sage/40 text-2xl">✦ · · ✦</div>
            <p className="font-inter text-charcoal/70 leading-relaxed text-base mb-6">
              {c.intro[0]}
            </p>
            <ul className="font-inter text-sm text-charcoal/60 space-y-2 mb-10">
              {c.services.map((s) => (
                <li key={s.id} className="flex items-baseline gap-3">
                  <span className="text-terracotta" aria-hidden>
                    ✦
                  </span>
                  <span>
                    <span className="text-charcoal">{s.name}</span>
                    {s.subtitle ? ` · ${s.subtitle.split(" · ")[0]}` : ""}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/massagen"
              className="inline-block bg-charcoal text-cream font-inter text-sm tracking-wide px-8 py-3.5 rounded-full hover:bg-charcoal/80 transition-colors duration-300"
            >
              Zu den Massagen →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
