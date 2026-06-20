import type { Metadata } from "next";
import LegalArticle from "../components/LegalArticle";
import { datenschutz } from "@/content/legal/datenschutz";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  robots: { index: true, follow: false },
};

export default function Datenschutz() {
  return <LegalArticle doc={datenschutz} />;
}
