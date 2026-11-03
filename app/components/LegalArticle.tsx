import Link from "next/link";
import { Fragment } from "react";
import type { LegalDocument } from "@/content/types";

// Turn bare emails and URLs inside legal copy into links, so the content files
// can stay plain strings.
const TOKEN = /(https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,})/g;

function linkify(text: string) {
  const parts = text.split(TOKEN);
  return parts.map((part, i) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-charcoal transition-colors break-words"
        >
          {part}
        </a>
      );
    }
    if (/^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(part)) {
      return (
        <a
          key={i}
          href={`mailto:${part}`}
          className="underline hover:text-charcoal transition-colors break-words"
        >
          {part}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default function LegalArticle({
  doc,
  notice,
}: {
  doc: LegalDocument;
  notice?: string;
}) {
  return (
    <div className="min-h-screen bg-cream pt-32 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-inter text-sm text-charcoal/70 hover:text-charcoal transition-colors mb-12"
        >
          ← Zurück zur Startseite
        </Link>

        <h1 className="font-cormorant text-5xl text-charcoal mb-2">{doc.title}</h1>
        {doc.subtitle && (
          <p className="font-inter text-sm text-charcoal/70 mb-2">{doc.subtitle}</p>
        )}
        <p className="font-inter text-sm text-charcoal/70 mb-12">{doc.updated}</p>

        {notice && (
          <p className="font-inter text-sm bg-brand/30 text-charcoal rounded-xl px-5 py-4 mb-10">
            {notice}
          </p>
        )}

        <div className="space-y-10 font-inter text-sm text-charcoal/80 leading-relaxed">
          {doc.sections.map((section, i) => (
            <section key={i}>
              <h2 className="font-cormorant text-2xl text-charcoal mb-3">
                {section.heading}
              </h2>
              {section.body?.map((p, j) => (
                <p key={j} className={j > 0 ? "mt-2" : undefined}>
                  {linkify(p)}
                </p>
              ))}
              {section.list && (
                <ul className="mt-3 space-y-2 list-disc list-inside">
                  {section.list.map((item, j) => (
                    <li key={j}>{linkify(item)}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
