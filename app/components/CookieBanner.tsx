"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("lullaby_cookie_notice");
    if (!accepted) setVisible(true);
  }, []);

  const dismiss = () => {
    localStorage.setItem("lullaby_cookie_notice", "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur-sm px-6 py-4"
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-inter text-xs text-cream/70 leading-relaxed">
              Diese Website verwendet keine Tracking-Cookies. Nur technisch
              notwendige Cookies werden gesetzt.{" "}
              <a href="/datenschutz" className="underline hover:text-cream transition-colors">
                Datenschutzerklärung
              </a>
            </p>
            <button
              onClick={dismiss}
              className="shrink-0 bg-brand text-charcoal font-inter text-xs font-medium px-6 py-2.5 rounded-full hover:bg-brand/80 transition-colors"
            >
              Verstanden
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
