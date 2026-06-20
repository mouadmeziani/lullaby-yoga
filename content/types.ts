// Shared content types for the LULLABY site.
//
// Principle: components import data shaped by these interfaces from `content/`.
// No marketing copy or image paths are hardcoded inside components.
// All text is German (de_DE) per the project's language constraint.

/** A link/button: visible label + destination. `external` opens in a new tab. */
export interface CTA {
  label: string;
  href: string;
  external?: boolean;
}

/** An image asset reference plus its accessibility / SEO text. */
export interface ImageRef {
  /** Public path, e.g. "/images/hero/studio-raum.jpg". */
  src: string;
  /** Required German alt text (keyword-aware per SEO brief). */
  alt: string;
  /** Optional title attribute — the SEO brief requests title tags on images. */
  title?: string;
}

/** A short verbatim epigraph used above class/section headings. */
export interface Quote {
  text: string;
  author?: string;
}

export interface SiteMetadata {
  siteName: string;
  titleDefault: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  locale: string;
  url: string;
  ogImage: ImageRef;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  /** Leading statement — the nervous-system / regulation positioning (H1). */
  tagline: string;
  ctas: CTA[];
  image: ImageRef;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  cta?: CTA;
  image: ImageRef;
}

/** A single regulation offering shown on the homepage Classes section. */
export interface ClassItem {
  id: string;
  name: string;
  quote?: Quote;
  /** Full description — one entry per paragraph (verbatim from LULLABY.docx). */
  description: string[];
  /** Faithful short condensation for compact cards (not new claims). */
  excerpt: string;
  duration?: string;
  /** Legal/safety note, e.g. "ersetzt keine psychotherapeutische Behandlung". */
  note?: string;
  ctas: CTA[];
  image: ImageRef;
}

export interface ClassesContent {
  eyebrow: string;
  title: string;
  intro?: string;
  items: ClassItem[];
  /** "Alle Regulationsklassen – Kursplan" link (→ Eversports). */
  cta: CTA;
}

export interface StudioFeature {
  icon: string;
  title: string;
  description: string;
}

export interface StudioContent {
  quote: Quote;
  features: StudioFeature[];
  image: ImageRef;
}

/** A bookable massage / bodywork service. */
export interface MassageService {
  id: string;
  name: string;
  /** Sub-line, e.g. "Thai Yoga auf dem Boden". */
  subtitle?: string;
  description: string[];
  /** Price tiers, e.g. [{ duration: "60 Min.", price: "79,- €" }]. */
  prices: { duration: string; price: string }[];
  /** Per-service note, e.g. "inkl. Raum für Ankommen und Nachspüren". */
  note?: string;
  cta: CTA;
  image: ImageRef;
}

export interface MassageContent {
  eyebrow: string;
  title: string;
  /** Lead image for the /massagen page header. */
  image: ImageRef;
  intro: string[];
  services: MassageService[];
  /** Wellness disclaimer (verbatim, legally relevant) shown small at the bottom. */
  disclaimer: string;
  /** AGB consent line + link to the (still to be drafted) AGB document. */
  agb: { text: string; cta: CTA };
}

export interface RentalContent {
  eyebrow: string;
  title: string;
  intro: string[];
  equipmentTitle: string;
  equipment: string[];
  locationTitle: string;
  location: string[];
  closing: string;
  cta: CTA;
  image: ImageRef;
  /** Secondary image showing the equipment/Ausstattung. */
  equipmentImage?: ImageRef;
}

export interface BookingCTAContent {
  eyebrow: string;
  title: string;
  body: string;
  cta: CTA;
  perks: { icon: string; label: string }[];
  rating?: string;
}

export interface GalleryContent {
  eyebrow: string;
  title: string;
  images: (ImageRef & { tall?: boolean })[];
}

export interface ContactDetail {
  icon: string;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  infoTitle: string;
  details: ContactDetail[];
  rating?: string;
  form: {
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailRequiredError: string;
    emailInvalidError: string;
    messageLabel: string;
    messagePlaceholder: string;
    messageError: string;
    submitLabel: string;
    /** Text preceding the inline Datenschutz link, rendered by the component. */
    privacyNote: string;
    /** mailto recipient. */
    recipient: string;
  };
  thankYou: { title: string; body: string };
}

// ── Legal ───────────────────────────────────────────────────────────────────

export interface LegalSection {
  heading: string;
  body?: string[];
  list?: string[];
}

export interface LegalDocument {
  title: string;
  /** e.g. "Angaben gemäß § 5 DDG". */
  subtitle?: string;
  /** e.g. "Stand: Juni 2026". */
  updated: string;
  sections: LegalSection[];
}
