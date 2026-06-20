"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { aboutContent as c } from "@/content/sections/about";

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
              {c.eyebrow}
            </p>
            <h2 className="font-cormorant text-4xl md:text-5xl text-charcoal leading-snug mb-8">
              <span className="italic">{c.title}</span>
            </h2>

            {/* Botanical divider */}
            <div className="mb-8 text-sage/40 text-2xl">✦ · · ✦</div>

            <div className="font-inter text-charcoal/70 leading-relaxed space-y-5 text-base">
              {c.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {c.cta && (
              <a
                href={c.cta.href}
                {...(c.cta.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-block mt-10 bg-charcoal text-cream font-inter text-sm tracking-wide px-8 py-3.5 rounded-full hover:bg-charcoal/80 transition-colors duration-300"
              >
                {c.cta.label} →
              </a>
            )}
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
                src={c.image.src}
                alt={c.image.alt}
                title={c.image.title}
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
