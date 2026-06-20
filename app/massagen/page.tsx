import type { Metadata } from "next";
import MassageView from "../components/MassageView";
import { massageContent } from "@/content/sections/massage";

export const metadata: Metadata = {
  title: "Körperarbeit & Massage in Düsseldorf",
  description:
    "Achtsame Körperarbeit und Massagen bei LULLABY in Düsseldorf: Healing Waves (Thai Yoga), Soul Touch, River Flows In You und Sensitiv Touch. Langsame, absichtslose Berührung mit Jasmina Hubijar.",
  alternates: { canonical: "/massagen" },
  openGraph: {
    title: "Körperarbeit & Massage in Düsseldorf · LULLABY",
    description:
      "Achtsame Körperarbeit und Massagen in Düsseldorf — Thai Yoga, intuitive Ölmassage und traumasensible Begegnung.",
    images: [massageContent.image.src],
  },
};

export default function MassagenPage() {
  return <MassageView />;
}
