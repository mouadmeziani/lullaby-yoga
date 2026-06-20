import type { ClassesContent } from "@/content/types";

// Source: LULLABY.docx, "Ein Einblick in die Regulationsangebote".
// These 3 offerings REPLACE the old generic placeholders (Vinyasa, Yin & Yang,
// Klang & Yoga, 1:1, Workshops) — confirmed with the user. The full plan lives
// on Eversports, linked via the section CTA.
//
// `excerpt` is a faithful condensation of the verbatim `description` for compact
// cards — it introduces no new claims.
export const classesContent: ClassesContent = {
  eyebrow: "Angebot",
  title: "Regulationsangebote",
  intro: "Ein Einblick in die Kurse zur Beruhigung deines Nervensystems.",
  items: [
    {
      id: "yin-yoga",
      name: "Yin Yoga mit achtsamer Berührung",
      quote: {
        text: "Jenseits von richtig und falsch liegt ein Ort. Dort treffen wir uns.",
        author: "Rumi",
      },
      description: [
        "Hier dürfen Zeit und Schwerkraft dich dabei unterstützen, mehr und mehr in dich hinein zu sinken und in Verbindung mit dir selbst zu kommen. Sie laden dich ein, Muskelkraft zu lösen und innerlich weich zu werden, wie eine Schneeflocke, die in der warmen Mittagssonne zu schmelzen beginnt.",
        "Im Yin entsteht Raum für dein eigenes Empfinden und deine eigene Wahrnehmung. Es gibt kein richtig oder falsch. Wir üben stets mit neugierigem Entdeckergeist und bleiben in einer wohlwollenden Haltung uns selbst gegenüber.",
        "Während der Haltungen, die du einige Minuten hältst, gibt es kleine und feine Berührungsimpulse. Meine Hand begleitet dich, und du darfst fühlen, dass diese Hand nichts von dir fordert. Sie ist einfach da, hört zu und unterstützt dich in deinem Erleben.",
      ],
      excerpt:
        "Zeit und Schwerkraft laden dich ein, innerlich weich zu werden und in Verbindung mit dir selbst zu kommen — begleitet von feinen, absichtslosen Berührungsimpulsen.",
      ctas: [
        {
          label: "Buchen",
          href: "https://www.eversports.de/s/lullaby",
          external: true,
        },
      ],
      image: {
        src: "/images/hero.jpg",
        alt: "Yin Yoga mit achtsamer Berührung im LULLABY Studio Düsseldorf",
        title: "Yin Yoga mit achtsamer Berührung in Düsseldorf",
      },
    },
    {
      id: "traumasensibles-yoga",
      name: "(trauma)sensibles Yoga",
      quote: { text: "Trauma trennt – Yoga verbindet." },
      description: [
        "Diese traumasensible Yogapraxis lädt dich ein, (wieder) mehr in deinem Körper und im Raum anzukommen und dich darin zu orientieren. Du bist jederzeit eingeladen, deinen eigenen Bewegungsimpulsen und Bedürfnissen zu folgen und in deinem Tempo zu erforschen, was sich stimmig anfühlt.",
        "Im Mittelpunkt steht dein Erleben von Sicherheit, Stabilität und Selbstwirksamkeit. Du bist von Herzen willkommen mit all deinem Sein. Du darfst dich wahrnehmen, entscheiden, innehalten oder mitgehen, alles in deinem eigenen Rhythmus und ohne Bewertung.",
        "Die Praxis kann dich dabei unterstützen, mehr in die innere Sicherheit zu finden und deinen Körper wieder als einen möglichen sicheren Ort zu erfahren. Es entsteht Raum für Wahrnehmung statt Abwertung, für Präsenz statt Leistung und für Verbindung, zu dir selbst und zur Gruppe.",
        "Diese Klasse findet in einer geschlossenen Kleingruppe mit maximal 6 Teilnehmer:innen statt.",
      ],
      excerpt:
        "Eine traumasensible Praxis in geschlossener Kleingruppe (max. 6) — für Sicherheit, Stabilität und Selbstwirksamkeit, in deinem eigenen Tempo und ohne Bewertung.",
      note:
        "Diese Praxis kann eine wertvolle Unterstützung im Umgang mit Stress und innerer Anspannung sein, ersetzt jedoch keine psychotherapeutische oder medizinische Behandlung.",
      ctas: [
        // mailto targets are resolved against contact.recipient in the component layer (Phase 3).
        { label: "Einzelsetting anfragen", href: "#contact" },
        { label: "Gruppenklasse anfragen", href: "#contact" },
      ],
      image: {
        src: "/images/hands-moody.jpg",
        alt: "Traumasensibles Yoga in kleiner, sicherer Gruppe im LULLABY Düsseldorf",
        title: "Traumasensibles Yoga in Düsseldorf",
      },
    },
    {
      id: "endentspannung",
      name: "Endentspannung",
      duration: "45 Min",
      description: [
        "Wenn wir überreizt oder gestresst sind, ist unser Nervensystem oft nicht einfach verspannt, sondern in einem Zustand von erhöhter Aktivierung. Der Körper bleibt dann unbewusst in Alarmbereitschaft, auch wenn wir eigentlich zur Ruhe kommen wollen. Genau deshalb reicht reines Hinlegen oder Entspannen oft nicht aus.",
        "Damit echte Entspannung möglich wird, braucht das Nervensystem zuerst eine Möglichkeit, die innere Spannung abzubauen. Kleine, bewusste Bewegungen, besonders in Kombination mit Atem und Wahrnehmung, helfen dabei, diese Aktivierung zu regulieren. Der Körper bekommt dadurch die Chance, Stressenergie auszudrücken und zu entladen, statt sie festzuhalten.",
        "Erst wenn dieser Übergang stattgefunden hat, kann das Nervensystem in einen Zustand von Sicherheit wechseln. In diesem Zustand wird tiefe Ruhe möglich: Der Atem wird ruhiger, der Geist klarer, der Körper weicher.",
        "Darum ist es so wichtig, nicht nur über den Geist zu arbeiten, sondern Körper und Sinne einzubeziehen. Regulation passiert im Zusammenspiel, durch Bewegung, Atem und bewusste Wahrnehmung.",
      ],
      excerpt:
        "Sanfte, bewusste Bewegung mit Atem und Wahrnehmung hilft dem überreizten Nervensystem, Spannung zu lösen und in echte, tiefe Ruhe zu finden. Für feine Nervensysteme.",
      ctas: [
        {
          label: "Buchen",
          href: "https://www.eversports.de/s/lullaby",
          external: true,
        },
      ],
      image: {
        src: "/images/studio-pose.jpg",
        alt: "Endentspannung für ein feines Nervensystem im LULLABY Düsseldorf",
        title: "Endentspannung · 45 Minuten in Düsseldorf",
      },
    },
  ],
  cta: {
    label: "Alle Regulationsklassen — Kursplan",
    href: "https://www.eversports.de/s/lullaby",
    external: true,
  },
};
