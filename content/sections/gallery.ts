import type { GalleryContent } from "@/content/types";

// Currently references the existing optimized images so the live Gallery is
// unchanged. Phase 2 swaps these for the new studio/class/massage photos and
// updates alt/title text — see content/copy-mapping.md.
export const galleryContent: GalleryContent = {
  eyebrow: "Galerie",
  title: "Einblicke",
  images: [
    { src: "/images/hero.jpg", alt: "Ruhe und Stille im LULLABY Studio Düsseldorf", tall: true },
    { src: "/images/hands-nature.jpg", alt: "Achtsame Berührung im LULLABY Düsseldorf" },
    { src: "/images/mudra-orange.jpg", alt: "Hände und Präsenz im LULLABY Düsseldorf", tall: true },
    { src: "/images/hands-moody.jpg", alt: "Berührung und Verbindung im LULLABY Düsseldorf" },
    { src: "/images/studio-pose.jpg", alt: "Yoga-Praxis im LULLABY Studio Düsseldorf", tall: true },
    { src: "/images/adjustment.jpg", alt: "Begleitung in der Praxis im LULLABY Düsseldorf" },
    { src: "/images/studio-interior.jpg", alt: "Wohnlicher Innenraum des LULLABY Studios Düsseldorf" },
  ],
};
