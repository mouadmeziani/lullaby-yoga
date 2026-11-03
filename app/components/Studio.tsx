"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { studioContent as c } from "@/content/sections/studio";

export default function Studio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="studio" className="bg-white">
      {/* Full-width image with overlay and quote */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Image
          src={c.image.src}
          alt={c.image.alt}
          title={c.image.title}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-white/40" />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="text-center"
          >
            <p className="font-cormorant text-3xl md:text-5xl text-charcoal italic leading-relaxed max-w-3xl">
              &bdquo;{c.quote.text}&ldquo;
            </p>
            {c.quote.author && (
              <cite className="not-italic font-inter text-sm text-charcoal/70 mt-4 block">
                — {c.quote.author}
              </cite>
            )}
          </motion.blockquote>
        </div>
      </div>

      {/* Feature columns */}
      <div ref={ref} className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-12 text-center">
          {c.features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              <span className="text-4xl mb-4 block">{f.icon}</span>
              <h3 className="font-cormorant text-2xl text-charcoal mb-2">{f.title}</h3>
              <p className="font-inter text-sm text-charcoal/70">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
