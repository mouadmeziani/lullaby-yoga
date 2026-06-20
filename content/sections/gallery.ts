import type { GalleryContent } from "@/content/types";

// Currently references the existing optimized images so the live Gallery is
// unchanged. Phase 2 swaps these for the new studio/class/massage photos and
// updates alt/title text — see content/copy-mapping.md.
export const galleryContent: GalleryContent = {
  eyebrow: "Galerie",
  title: "Einblicke",
  images: [
    { src: "/images/gallery/licht-und-schatten.jpg", alt: "Licht und Schatten — Achtsamkeit im LULLABY Düsseldorf", tall: true },
    { src: "/images/gallery/haende-natur.jpg", alt: "Verbundene Hände in der Natur — LULLABY Düsseldorf" },
    { src: "/images/gallery/haende-erhoben.jpg", alt: "Erhobene Hände, achtsame Bewegung im LULLABY Düsseldorf", tall: true },
    { src: "/images/gallery/raum-detail.jpg", alt: "Wohnliches Raumdetail im LULLABY Studio Düsseldorf" },
    { src: "/images/gallery/gruppe-savasana.jpg", alt: "Gruppe in der Endentspannung im LULLABY Düsseldorf", tall: true },
    { src: "/images/gallery/licht-raum.jpg", alt: "Stiller Raum mit Tageslicht im LULLABY Düsseldorf" },
    { src: "/images/gallery/jasmina-rhein.jpg", alt: "Jasmina Hubijar am Rhein in Düsseldorf" },
  ],
};
