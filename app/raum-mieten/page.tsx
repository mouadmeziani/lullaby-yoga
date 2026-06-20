import type { Metadata } from "next";
import RentalView from "../components/RentalView";
import { rentalContent } from "@/content/sections/rental";

export const metadata: Metadata = {
  title: "Raum mieten in Düsseldorf",
  description:
    "Liebevoll gestalteter Raum mit Wohnzimmer-Atmosphäre im Herzen von Düsseldorf (Friedrichstadt), ca. 30 m², für bis zu 10 Personen. Ideal für Workshops, Coachings, Yoga, Körperarbeit und Herzensprojekte.",
  alternates: { canonical: "/raum-mieten" },
  openGraph: {
    title: "Raum mieten in Düsseldorf · LULLABY",
    description:
      "Wohnlicher Raum (ca. 30 m²) in der Düsseldorfer Friedrichstadt für Workshops, Coachings, Yoga und Körperarbeit.",
    images: [rentalContent.image.src],
  },
};

export default function RaumMietenPage() {
  return <RentalView />;
}
