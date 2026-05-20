"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

type Photo = { src: string; alt: string; tall?: boolean };

const photos: Photo[] = [
  { src: "/images/hero.jpg", alt: "Savasana mit Klangschale", tall: true },
  { src: "/images/hands-nature.jpg", alt: "Verbundene Hände in der Natur" },
  { src: "/images/mudra-orange.jpg", alt: "Mudra Hände vor Terrakotta Wand", tall: true },
  { src: "/images/hands-moody.jpg", alt: "Hände in der Natur, atmosphärisch" },
  { src: "/images/studio-pose.jpg", alt: "Yoga Pose im Studio", tall: true },
  { src: "/images/adjustment.jpg", alt: "Hands-on Adjustment im Unterricht" },
  { src: "/images/studio-interior.jpg", alt: "LULLABY Studio Innenraum" },
];

const COLUMN_COUNT = 3;

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  // Distribute photos round-robin into columns to maintain visual balance
  const columns: Array<Array<{ photo: Photo; originalIndex: number }>> = Array.from(
    { length: COLUMN_COUNT },
    () => []
  );
  photos.forEach((photo, i) => {
    columns[i % COLUMN_COUNT].push({ photo, originalIndex: i });
  });

  const openAt = (i: number) => {
    setIndex(i);
    setOpen(true);
  };

  return (
    <section id="gallery" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-inter text-xs tracking-[0.3em] text-sage uppercase mb-4">
            Galerie
          </p>
          <h2 className="font-cormorant text-4xl md:text-5xl text-charcoal">
            <span className="italic">Einblicke</span>
          </h2>
        </motion.div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3 md:gap-4">
              {col.map(({ photo, originalIndex }, i) => (
                <GalleryItem
                  key={photo.src}
                  photo={photo}
                  staggerIndex={colIdx + i * COLUMN_COUNT}
                  isInView={isInView}
                  onOpen={() => openAt(originalIndex)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={photos.map((p) => ({ src: p.src, alt: p.alt }))}
        index={index}
      />
    </section>
  );
}

function GalleryItem({
  photo,
  staggerIndex,
  isInView,
  onOpen,
}: {
  photo: Photo;
  staggerIndex: number;
  isInView: boolean;
  onOpen: () => void;
}) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: staggerIndex * 0.06 }}
      className={`relative overflow-hidden rounded-xl cursor-pointer group block w-full ${
        photo.tall ? "h-72 md:h-96" : "h-52 md:h-64"
      }`}
      onClick={onOpen}
      aria-label={`Bild öffnen: ${photo.alt}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 768px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/25 transition-colors duration-500 flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-cream/95 rounded-full p-2">
          <div className="relative w-10 h-10">
            <Image
              src="/images/logo.png"
              alt=""
              aria-hidden
              fill
              sizes="40px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </motion.button>
  );
}
