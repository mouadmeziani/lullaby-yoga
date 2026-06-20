"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { rentalContent as c } from "@/content/sections/rental";

export default function RentalView() {
  return (
    <main className="bg-cream">
      {/* Hero */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-inter text-xs tracking-[0.3em] text-sage uppercase mb-4">
            {c.eyebrow}
          </p>
          <h1 className="font-cormorant text-5xl md:text-6xl text-charcoal mb-8">
            <span className="italic">{c.title}</span>
          </h1>
          <div className="font-inter text-charcoal/70 leading-relaxed space-y-4 text-base md:text-lg">
            {c.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-12 relative h-[40vh] md:h-[60vh] rounded-2xl overflow-hidden">
          <Image
            src={c.image.src}
            alt={c.image.alt}
            title={c.image.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* Ausstattung + Lage */}
      <section className="py-12 md:py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-cormorant text-3xl md:text-4xl text-charcoal mb-6">
              {c.equipmentTitle}
            </h2>
            <ul className="font-inter text-base text-charcoal/70 space-y-3 mb-10">
              {c.equipment.map((item) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span className="text-terracotta" aria-hidden>
                    ✦
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="font-cormorant text-3xl md:text-4xl text-charcoal mb-6">
              {c.locationTitle}
            </h2>
            <div className="font-inter text-base text-charcoal/70 space-y-4">
              {c.location.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>

          {c.equipmentImage && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative h-[480px] rounded-2xl overflow-hidden"
            >
              <Image
                src={c.equipmentImage.src}
                alt={c.equipmentImage.alt}
                title={c.equipmentImage.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </motion.div>
          )}
        </div>
      </section>

      {/* Closing + CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-3xl mx-auto text-center border-t border-charcoal/10 pt-12">
          <p className="font-cormorant text-2xl md:text-3xl text-charcoal italic leading-relaxed mb-8">
            {c.closing}
          </p>
          <Link
            href={c.cta.href}
            className="inline-block bg-charcoal text-cream font-inter text-sm tracking-wide px-8 py-3.5 rounded-full hover:bg-charcoal/80 transition-colors duration-300"
          >
            {c.cta.label} →
          </Link>
        </div>
      </section>
    </main>
  );
}
