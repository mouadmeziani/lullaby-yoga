"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const subject = encodeURIComponent(`Nachricht von ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nE-Mail: ${data.email}\n\n${data.message}`
    );
    window.location.href = `mailto:jasminahubijar@rocketmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-inter text-xs tracking-[0.3em] text-sage uppercase mb-4">
            Kontakt
          </p>
          <h2 className="font-cormorant text-4xl md:text-5xl text-charcoal">
            Sag <span className="italic">Hallo</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-cormorant text-2xl text-charcoal mb-6">
                Komm vorbei
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <span className="text-xl mt-0.5">📍</span>
                  <div>
                    <p className="font-inter text-sm font-medium text-charcoal mb-0.5">
                      Studio
                    </p>
                    <a
                      href="https://maps.app.goo.gl/vXTqEhqDdbwguDUK6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-inter text-sm text-charcoal/60 hover:text-terracotta transition-colors"
                    >
                      Fürstenwall 179<br />40215 Düsseldorf
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-xl mt-0.5">📸</span>
                  <div>
                    <p className="font-inter text-sm font-medium text-charcoal mb-0.5">
                      Instagram
                    </p>
                    <a
                      href="https://www.instagram.com/lullaby_duesseldorf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-inter text-sm text-charcoal/60 hover:text-terracotta transition-colors"
                    >
                      @lullaby_duesseldorf
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-xl mt-0.5">✉️</span>
                  <div>
                    <p className="font-inter text-sm font-medium text-charcoal mb-0.5">
                      E-Mail
                    </p>
                    <a
                      href="mailto:jasminahubijar@rocketmail.com"
                      className="font-inter text-sm text-charcoal/60 hover:text-terracotta transition-colors break-all"
                    >
                      jasminahubijar@rocketmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-xl mt-0.5">📞</span>
                  <div>
                    <p className="font-inter text-sm font-medium text-charcoal mb-0.5">
                      Telefon
                    </p>
                    <a
                      href="tel:+4915202650223"
                      className="font-inter text-sm text-charcoal/60 hover:text-terracotta transition-colors"
                    >
                      +49 1520 2650223
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-xl mt-0.5">🌐</span>
                  <div>
                    <p className="font-inter text-sm font-medium text-charcoal mb-0.5">
                      Online buchen
                    </p>
                    <a
                      href="https://www.eversports.de/s/lullaby"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-inter text-sm text-charcoal/60 hover:text-terracotta transition-colors"
                    >
                      eversports.de/s/lullaby
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <div className="inline-flex items-center gap-2 bg-white rounded-xl px-5 py-3 shadow-sm">
                <span className="text-brand text-lg">★</span>
                <span className="font-inter text-sm text-charcoal">
                  5.0 auf Eversports
                </span>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <div className="bg-white rounded-2xl p-10 text-center">
                <p className="font-cormorant text-3xl text-charcoal mb-3">
                  Danke schön ✦
                </p>
                <p className="font-inter text-sm text-charcoal/60">
                  Deine Nachricht wurde geöffnet. Jasmina meldet sich bald bei dir!
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-2xl p-8 md:p-10 shadow-sm space-y-6"
              >
                <div>
                  <label className="font-inter text-xs tracking-wider text-charcoal/60 uppercase block mb-2">
                    Name
                  </label>
                  <input
                    {...register("name", { required: "Bitte gib deinen Namen ein" })}
                    type="text"
                    className="w-full border border-charcoal/10 rounded-lg px-4 py-3 font-inter text-sm text-charcoal bg-cream focus:outline-none focus:border-sage transition-colors"
                    placeholder="Dein Name"
                  />
                  {errors.name && (
                    <p className="font-inter text-xs text-terracotta mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="font-inter text-xs tracking-wider text-charcoal/60 uppercase block mb-2">
                    E-Mail
                  </label>
                  <input
                    {...register("email", {
                      required: "Bitte gib deine E-Mail-Adresse ein",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Ungültige E-Mail-Adresse",
                      },
                    })}
                    type="email"
                    className="w-full border border-charcoal/10 rounded-lg px-4 py-3 font-inter text-sm text-charcoal bg-cream focus:outline-none focus:border-sage transition-colors"
                    placeholder="deine@email.de"
                  />
                  {errors.email && (
                    <p className="font-inter text-xs text-terracotta mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="font-inter text-xs tracking-wider text-charcoal/60 uppercase block mb-2">
                    Nachricht
                  </label>
                  <textarea
                    {...register("message", { required: "Bitte schreib eine Nachricht" })}
                    rows={5}
                    className="w-full border border-charcoal/10 rounded-lg px-4 py-3 font-inter text-sm text-charcoal bg-cream focus:outline-none focus:border-sage transition-colors resize-none"
                    placeholder="Deine Nachricht…"
                  />
                  {errors.message && (
                    <p className="font-inter text-xs text-terracotta mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full bg-charcoal text-cream font-inter text-sm font-medium py-4 rounded-full hover:bg-charcoal/80 transition-colors duration-300 tracking-wide"
                >
                  Senden →
                </button>
                <p className="font-inter text-xs text-charcoal/40 text-center">
                  Deine Daten werden ausschließlich zur Beantwortung deiner Anfrage verwendet.{" "}
                  <a href="/datenschutz" className="underline hover:text-charcoal/60">
                    Datenschutzerklärung
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
