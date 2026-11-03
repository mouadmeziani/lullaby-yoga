"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useState } from "react";
import { contactContent as c } from "@/content/sections/contact";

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
    window.location.href = `mailto:${c.form.recipient}?subject=${subject}&body=${body}`;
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
          <p className="font-inter text-xs tracking-[0.3em] text-moss uppercase mb-4">
            {c.eyebrow}
          </p>
          <h2 className="font-cormorant text-4xl md:text-5xl text-charcoal">
            <span className="italic">{c.title}</span>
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
                {c.infoTitle}
              </h3>
              <div className="space-y-5">
                {c.details.map((d) => (
                  <div key={d.label} className="flex items-start gap-4">
                    <span className="text-xl mt-0.5" aria-hidden>
                      {d.icon}
                    </span>
                    <div>
                      <p className="font-inter text-sm font-medium text-charcoal mb-0.5">
                        {d.label}
                      </p>
                      {d.href ? (
                        <a
                          href={d.href}
                          {...(d.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="font-inter text-sm text-charcoal/70 hover:text-clay transition-colors break-words"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <p className="font-inter text-sm text-charcoal/70">{d.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {c.rating && (
              <div className="pt-4">
                <div className="inline-flex items-center gap-2 bg-white rounded-xl px-5 py-3 shadow-sm">
                  <span className="text-brand text-lg">★</span>
                  <span className="font-inter text-sm text-charcoal">{c.rating}</span>
                </div>
              </div>
            )}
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
                  {c.thankYou.title}
                </p>
                <p className="font-inter text-sm text-charcoal/70">{c.thankYou.body}</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-2xl p-8 md:p-10 shadow-sm space-y-6"
              >
                <div>
                  <label className="font-inter text-xs tracking-wider text-charcoal/70 uppercase block mb-2">
                    {c.form.nameLabel}
                  </label>
                  <input
                    {...register("name", { required: c.form.nameError })}
                    type="text"
                    className="w-full border border-charcoal/10 rounded-lg px-4 py-3 font-inter text-sm text-charcoal bg-cream focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-cream focus:border-moss transition-colors"
                    placeholder={c.form.namePlaceholder}
                  />
                  {errors.name && (
                    <p className="font-inter text-xs text-clay mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="font-inter text-xs tracking-wider text-charcoal/70 uppercase block mb-2">
                    {c.form.emailLabel}
                  </label>
                  <input
                    {...register("email", {
                      required: c.form.emailRequiredError,
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: c.form.emailInvalidError,
                      },
                    })}
                    type="email"
                    className="w-full border border-charcoal/10 rounded-lg px-4 py-3 font-inter text-sm text-charcoal bg-cream focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-cream focus:border-moss transition-colors"
                    placeholder={c.form.emailPlaceholder}
                  />
                  {errors.email && (
                    <p className="font-inter text-xs text-clay mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="font-inter text-xs tracking-wider text-charcoal/70 uppercase block mb-2">
                    {c.form.messageLabel}
                  </label>
                  <textarea
                    {...register("message", { required: c.form.messageError })}
                    rows={5}
                    className="w-full border border-charcoal/10 rounded-lg px-4 py-3 font-inter text-sm text-charcoal bg-cream focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-cream focus:border-moss transition-colors resize-none"
                    placeholder={c.form.messagePlaceholder}
                  />
                  {errors.message && (
                    <p className="font-inter text-xs text-clay mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full bg-charcoal text-cream font-inter text-sm font-medium py-4 rounded-full hover:bg-charcoal/80 transition-colors duration-300 tracking-wide"
                >
                  {c.form.submitLabel}
                </button>
                <p className="font-inter text-xs text-charcoal/70 text-center">
                  {c.form.privacyNote}{" "}
                  <a href="/datenschutz" className="underline hover:text-charcoal/70">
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
