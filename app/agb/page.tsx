import type { Metadata } from "next";
import LegalArticle from "../components/LegalArticle";
import { agb } from "@/content/legal/agb";

export const metadata: Metadata = {
  title: "AGB",
  // Draft, unpublished terms — keep out of the search index until finalized.
  robots: { index: false, follow: false },
};

export default function AGB() {
  return (
    <LegalArticle
      doc={agb}
      notice="Hinweis: Diese AGB sind ein unveröffentlichter Entwurf und noch nicht rechtsverbindlich. Sie werden vor Veröffentlichung rechtlich geprüft und ergänzt."
    />
  );
}
