import type { BookingCTAContent } from "@/content/types";

// Booking stays on Eversports for now (a custom booking backend is a future phase).
export const bookingCTAContent: BookingCTAContent = {
  eyebrow: "Online buchen",
  title: "Bereit für deine Praxis?",
  body: "Buche deine Klasse ganz einfach online über Eversports — alle Termine, Preise und Pakete auf einen Blick.",
  cta: {
    label: "Zur Buchung bei Eversports",
    href: "https://www.eversports.de/s/lullaby",
    external: true,
  },
  perks: [
    { icon: "🕊", label: "Echtzeit-Verfügbarkeit" },
    { icon: "✦", label: "Sichere Online-Zahlung" },
    { icon: "✿", label: "Flexible Stornierung" },
  ],
  rating: "★ 5.0 — Bewertet auf Eversports",
};
