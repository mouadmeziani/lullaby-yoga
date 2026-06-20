"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { massageContent as c } from "@/content/sections/massage";
import type { MassageService } from "@/content/types";

function ServiceRow({ service, index }: { service: MassageService; index: number }) {
  const flip = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="grid md:grid-cols-2 gap-10 md:gap-16 items-center"
    >
      <div className={`relative h-[420px] rounded-2xl overflow-hidden ${flip ? "md:order-2" : ""}`}>
        <Image
          src={service.image.src}
          alt={service.image.alt}
          title={service.image.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>

      <div className={flip ? "md:order-1" : ""}>
        <h2 className="font-cormorant text-3xl md:text-4xl text-charcoal mb-2">
          {service.name}
        </h2>
        {service.subtitle && (
          <p className="font-inter text-sm text-sage mb-6">{service.subtitle}</p>
        )}
        <div className="font-inter text-charcoal/70 leading-relaxed space-y-4 text-base">
          {service.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {service.prices.map((pr) => (
            <span key={pr.duration} className="font-inter text-sm text-charcoal">
              <span className="text-charcoal/50">{pr.duration}</span>{" "}
              <span className="font-medium">{pr.price}</span>
            </span>
          ))}
        </div>
        {service.note && (
          <p className="font-inter text-xs text-charcoal/40 mt-2">{service.note}</p>
        )}

        <div className="mt-8">
          {service.cta.external ? (
            <a
              href={service.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-charcoal text-cream font-inter text-sm tracking-wide px-8 py-3.5 rounded-full hover:bg-charcoal/80 transition-colors duration-300"
            >
              {service.cta.label} →
            </a>
          ) : (
            <Link
              href={service.cta.href}
              className="inline-block bg-charcoal text-cream font-inter text-sm tracking-wide px-8 py-3.5 rounded-full hover:bg-charcoal/80 transition-colors duration-300"
            >
              {service.cta.label} →
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function MassageView() {
  return (
    <main className="bg-cream">
      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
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
        <div className="max-w-5xl mx-auto mt-12 relative h-[40vh] md:h-[55vh] rounded-2xl overflow-hidden">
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

      {/* Services */}
      <section className="py-12 md:py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-20 md:space-y-28">
          {c.services.map((s, i) => (
            <ServiceRow key={s.id} service={s} index={i} />
          ))}
        </div>
      </section>

      {/* Disclaimer + AGB */}
      <section className="px-6 pb-24">
        <div className="max-w-3xl mx-auto border-t border-charcoal/10 pt-10 space-y-4 text-center">
          <p className="font-inter text-xs text-charcoal/50 leading-relaxed">
            {c.disclaimer}
          </p>
          <p className="font-inter text-xs text-charcoal/50">
            {c.agb.text}{" "}
            <Link href={c.agb.cta.href} className="underline hover:text-charcoal transition-colors">
              {c.agb.cta.label}
            </Link>
          </p>
          <div className="pt-4">
            <Link
              href="/#contact"
              className="font-inter text-sm text-terracotta hover:text-charcoal transition-colors"
            >
              Fragen? Schreib mir →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
