"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { classesContent as c } from "@/content/sections/classes";
import type { ClassItem } from "@/content/types";

function ClassCard({ cls, index }: { cls: ClassItem; index: number }) {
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
          src={cls.image.src}
          alt={cls.image.alt}
          title={cls.image.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 hover:scale-105"
        />
        {cls.duration && (
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur-sm text-charcoal font-inter text-xs tracking-wide px-3 py-1 rounded-full">
              {cls.duration}
            </span>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-cormorant text-2xl text-charcoal mb-2">{cls.name}</h3>
        {cls.quote && (
          <p className="font-cormorant italic text-base text-sage mb-3">
            &bdquo;{cls.quote.text}&ldquo;
            {cls.quote.author ? ` — ${cls.quote.author}` : ""}
          </p>
        )}
        <p className="font-inter text-sm text-charcoal/60 leading-relaxed flex-1">
          {cls.excerpt}
        </p>
        {cls.note && (
          <p className="font-inter text-xs text-charcoal/40 leading-relaxed mt-4">
            {cls.note}
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {cls.ctas.map((cta) =>
            cta.external ? (
              <a
                key={cta.label}
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-inter text-sm text-terracotta hover:gap-2 transition-all duration-300"
              >
                {cta.label} →
              </a>
            ) : (
              <Link
                key={cta.label}
                href={cta.href}
                className="inline-flex items-center gap-1 font-inter text-sm text-terracotta hover:gap-2 transition-all duration-300"
              >
                {cta.label} →
              </Link>
            )
          )}
        </div>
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
            {c.eyebrow}
          </p>
          <h2 className="font-cormorant text-4xl md:text-5xl text-charcoal">
            <span className="italic">{c.title}</span>
          </h2>
          {c.intro && (
            <p className="font-inter text-base text-charcoal/60 mt-4 max-w-xl mx-auto">
              {c.intro}
            </p>
          )}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {c.items.map((cls, i) => (
            <ClassCard key={cls.id} cls={cls} index={i} />
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href={c.cta.href}
            {...(c.cta.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="inline-flex items-center gap-2 bg-charcoal text-cream font-inter text-sm font-medium px-8 py-3.5 rounded-full hover:bg-charcoal/80 transition-colors duration-300 tracking-wide"
          >
            {c.cta.label} →
          </a>
        </div>
      </div>
    </section>
  );
}
