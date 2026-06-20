import type { ContactContent } from "@/content/types";

// Contact details (name, address, email, phone, Instagram, Eversports) are
// CONFIRMED correct by the user. Form labels/messages extracted verbatim from
// the existing Contact component.
export const contactContent: ContactContent = {
  eyebrow: "Kontakt",
  title: "Sag Hallo",
  infoTitle: "Komm vorbei",
  details: [
    {
      icon: "📍",
      label: "Studio",
      value: "Fürstenwall 179, 40215 Düsseldorf",
      href: "https://maps.app.goo.gl/vXTqEhqDdbwguDUK6",
      external: true,
    },
    {
      icon: "📸",
      label: "Instagram",
      value: "@lullaby_duesseldorf",
      href: "https://www.instagram.com/lullaby_duesseldorf",
      external: true,
    },
    {
      icon: "✉️",
      label: "E-Mail",
      value: "jasminahubijar@rocketmail.com",
      href: "mailto:jasminahubijar@rocketmail.com",
    },
    {
      icon: "📞",
      label: "Telefon",
      value: "+49 1520 2650223",
      href: "tel:+4915202650223",
    },
    {
      icon: "🌐",
      label: "Online buchen",
      value: "eversports.de/s/lullaby",
      href: "https://www.eversports.de/s/lullaby",
      external: true,
    },
  ],
  rating: "5.0 auf Eversports",
  form: {
    nameLabel: "Name",
    namePlaceholder: "Dein Name",
    nameError: "Bitte gib deinen Namen ein",
    emailLabel: "E-Mail",
    emailPlaceholder: "deine@email.de",
    emailRequiredError: "Bitte gib deine E-Mail-Adresse ein",
    emailInvalidError: "Ungültige E-Mail-Adresse",
    messageLabel: "Nachricht",
    messagePlaceholder: "Deine Nachricht…",
    messageError: "Bitte schreib eine Nachricht",
    submitLabel: "Senden →",
    privacyNote:
      "Deine Daten werden ausschließlich zur Beantwortung deiner Anfrage verwendet.",
    recipient: "jasminahubijar@rocketmail.com",
  },
  thankYou: {
    title: "Danke schön ✦",
    body: "Deine Nachricht wurde geöffnet. Jasmina meldet sich bald bei dir!",
  },
};
