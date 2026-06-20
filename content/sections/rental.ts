import type { RentalContent } from "@/content/types";

// Source: "Lullaby Mieten.docx" (verbatim). NEW offering → own page at /raum-mieten.
// Booking/availability is a manual enquiry (contact), not Eversports.
export const rentalContent: RentalContent = {
  eyebrow: "Raum mieten",
  title: "Lullaby mieten",
  intro: [
    "Du suchst einen Ort für kreative Ideen, besondere Projekte oder inspirierende Begegnungen, fernab vom klassischen Studio- oder Seminarraum? Dann bist du hier genau richtig.",
    "Unser liebevoll gestalteter Raum mitten im Herzen von Düsseldorf bietet auf ca. 30 m² eine wohnliche Atmosphäre mit Wohnzimmer-Feeling. Ein Ort zum Ankommen, Wohlfühlen und Entfalten – für Menschen, die Raum für Kreativität, Austausch, Bewegung und neue Perspektiven suchen.",
    "Ob Workshops, Kreativformate, Coachings, Gesprächskreise, Yoga, Körperarbeit, Meditation oder Herzensprojekte – der Raum schafft einen angenehmen Rahmen für Ideen, die wachsen dürfen.",
  ],
  equipmentTitle: "Ausstattung",
  equipment: [
    "Platz für Gruppen bis ca. 10 Personen",
    "Yoga-Equipment für bis zu 10 Teilnehmende",
    "Yogamatten, Bolster, Kissen, Gurte und flauschige Decken",
    "Thai-Yoga-Bodenmatte",
    "Massageliege",
    "Kleine Teeküche",
    "Badezimmer",
    "WLAN",
    "Barrierefreier Zugang",
  ],
  locationTitle: "Lage",
  location: [
    "Mitten in der Düsseldorfer Friedrichstadt, zentral gelegen und hervorragend an den öffentlichen Nahverkehr angebunden. Die Innenstadt ist in wenigen Minuten erreichbar.",
  ],
  closing:
    "Wenn du einen Raum mit Wärme, Charakter und einer entspannten Wohlfühlatmosphäre suchst, freuen wir uns darauf, dein Projekt willkommen zu heißen. Für Anfragen und Verfügbarkeiten kontaktiere uns gerne.",
  cta: { label: "Raum anfragen", href: "/#contact" },
  image: {
    src: "/images/rental/raum-mieten.jpg",
    alt: "Mietbarer Raum mit Wohnzimmer-Atmosphäre im LULLABY Düsseldorf Friedrichstadt",
    title: "Raum mieten in Düsseldorf · LULLABY",
  },
  equipmentImage: {
    src: "/images/rental/ausstattung.jpg",
    alt: "Ausstattung des LULLABY Raums: Yogamatten, Bolster, Kissen und Decken",
    title: "Ausstattung · Raum mieten bei LULLABY",
  },
};
