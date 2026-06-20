import type { Metadata } from "next";
import LegalArticle from "../components/LegalArticle";
import { impressum } from "@/content/legal/impressum";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: true, follow: false },
};

export default function Impressum() {
  return <LegalArticle doc={impressum} />;
}
