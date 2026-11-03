"use client";

import { useEffect } from "react";

/**
 * Marks the document as hydrated.
 *
 * <p>Framer Motion renders each animated section's {@code initial} state into
 * the server HTML, so every one of them arrives as {@code opacity: 0}. Until
 * React hydrates and the scroll-reveal animations run, the page is blank —
 * which is exactly what a first, uncached visit looks like. On a refresh the
 * JavaScript is already cached, hydration is instant, and the problem appears
 * to vanish.
 *
 * <p>Worse than the flicker: if the JavaScript is slow, blocked by a network
 * failure, or throws during hydration, the site shows <em>nothing at all</em>
 * rather than degrading to plain content.
 *
 * <p>The paired CSS rule in {@code globals.css} keeps content visible until this
 * class lands. Content-first, animation as the enhancement — rather than
 * content hidden until an enhancement succeeds.
 */
export default function HydrationFlag() {
  useEffect(() => {
    document.documentElement.classList.add("hydrated");
  }, []);

  return null;
}
