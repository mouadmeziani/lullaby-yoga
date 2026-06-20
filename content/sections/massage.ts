import type { MassageContent } from "@/content/types";

// Source: "Körperarbeit Massage Angebot.docx" (verbatim copy & prices).
// This is a NEW offering with no prior section on the site. Decision (this
// session): it gets its own page at /massagen plus a teaser on the homepage.
//
// OPEN ITEMS (see STATUS-PHASE-1.md):
//  - The doc notes the section TITLE is missing. "Die Kunst der Berührung" is a
//    placeholder taken from the doc's own button label — confirm with Jasmina.
//  - `agb.cta` points at /agb, which still needs to be drafted & legally reviewed.
export const massageContent: MassageContent = {
  eyebrow: "Körperarbeit",
  title: "Die Kunst der Berührung", // TODO: confirm final title with Jasmina (doc: "TITEL fehlt").
  image: {
    src: "/images/massage/koerperarbeit.jpg",
    alt: "Achtsame Körperarbeit und Berührung bei LULLABY in Düsseldorf",
    title: "Körperarbeit & Massage · LULLABY Düsseldorf",
  },
  intro: [
    "Berührung ist so viel mehr als eine bloße Empfindung; sie birgt das Potenzial, tiefe, oft ungestillte Bedürfnisse in uns zu berühren. Sie ist eine Sprache, die sich nicht in Worte übersetzen lässt. Ein Körper spürt in jedem Moment, ob die Hand, die ihn berührt, etwas von ihm will oder etwas von ihm fordert, ob eine Berührung Sicherheit trägt oder Erwartung.",
    "Der Körper reagiert nicht auf Technik, sondern auf Beziehung, auf Nähe, auf Präsenz, auf die stille Frage: bin ich hier sicher.",
    "Meine Sessions sind langsam und absichtslos, wenig technisch oder mechanisch, der Körper zeigt mir eine Richtung und ich folge. In der Langsamkeit kann ein leiser Rhythmus entstehen, ein Raum für Loslassen und für Wahrnehmen, ohne dass etwas gemacht werden muss.",
  ],
  services: [
    {
      id: "healing-waves",
      name: "Healing Waves",
      subtitle: "Thai Yoga auf dem Boden",
      description: [
        "Thai Yoga ist das, was passiert, wenn zwei Körper in einen gemeinsamen Rhythmus zueinander finden. Es ist ein achtsamer Tanz für- und miteinander, eine Einladung, deinen Alltag hinter dir zu lassen und tief in dein eigenes Spüren einzutauchen.",
        "In dieser Begegnung dürfen Momente entstehen, in denen wir fast ineinander verschmelzen. Getragen von fließenden Bewegungen und dem Rhythmus der Berührung.",
        "Thai Yoga findet voll bekleidet auf einer weichen Unterlage am Boden statt. Während der Session führe ich dich durch verschiedene passive Dehnungen.",
      ],
      prices: [
        { duration: "60 Min.", price: "79,- €" },
        { duration: "90 Min.", price: "110,- €" },
      ],
      note: "inkl. Raum für Ankommen und Nachspüren",
      cta: {
        label: "Jetzt buchen",
        href: "https://www.eversports.de/s/lullaby",
        external: true,
      },
      image: {
        src: "/images/massage/healing-waves-thai-yoga.jpg",
        alt: "Healing Waves — Thai Yoga Körperarbeit auf dem Boden im LULLABY Düsseldorf",
        title: "Healing Waves · Thai Yoga in Düsseldorf",
      },
    },
    {
      id: "soul-touch",
      name: "Soul Touch",
      subtitle: "Intuitive Massage · Ölmassage mit 100 % naturreinen ätherischen Ölen",
      description: [
        "Jeder Körper ist einzigartig – und so sollte auch die Massage sein. Wie wir durchs Leben gegangen sind, zeigt sich oft im Körper. Im Atem. Im Muskeltonus. In der Wachsamkeit, die noch da ist. Und darin, wie viel Zeit ein Körper braucht, um zu spüren: Hier bin ich sicher.",
        "Deshalb arbeite ich intuitiv und ohne festen Ablauf. Die Berührung folgt keiner Absicht oder festen Technik, sondern dem, was dein Körper im jeweiligen Moment zeigt.",
      ],
      prices: [
        { duration: "60 Min.", price: "69,- €" },
        { duration: "90 Min.", price: "99,- €" },
      ],
      cta: {
        label: "Jetzt buchen",
        href: "https://www.eversports.de/s/lullaby",
        external: true,
      },
      image: {
        src: "/images/massage/soul-touch-oelmassage.jpg",
        alt: "Soul Touch — intuitive Ölmassage mit ätherischen Ölen im LULLABY Düsseldorf",
        title: "Soul Touch · Intuitive Massage in Düsseldorf",
      },
    },
    {
      id: "river-flows-in-you",
      name: "River Flows In You",
      subtitle: "Rücken-, Schulter- & Nacken in Fluss · Ölmassage mit 100 % naturreinen ätherischen Ölen",
      description: [
        "Der Rücken ist Bewegung, Verbindung und Fluss zugleich – getragen von einer inneren Struktur, durch die auch die Rückenmarksflüssigkeit ihren Rhythmus findet.",
        "Hier sammelt sich oft das, was wir über lange Zeit mit uns getragen haben. Nicht als bewusste Erinnerung, sondern als eine verkörperte Erfahrung, in der Art, wie der Körper sich aufrichtet, wie er reagiert, wie er hält.",
        "Auch Nacken und Schultern gehören in diesen Zusammenhang. Dort, wo wir ausrichten, tragen, kontrollieren oder kompensieren, zeigt sich oft etwas von dem, was uns innerlich begleitet hat.",
        "Diese Rückenmassage folgt genau diesem Bereich, nicht als Behandlung einzelner Zonen, sondern als fließende, zusammenhängende Berührung entlang des Rückens, der Schultern und des Nackens. Wie Wasser, das sich seinen Weg nicht nimmt, sondern findet, darf sich auch im Körper etwas wieder in Bewegung bringen. Ohne Druck. Ohne Ziel.",
      ],
      prices: [{ duration: "30 Min.", price: "48,- €" }],
      cta: {
        label: "Jetzt buchen",
        href: "https://www.eversports.de/s/lullaby",
        external: true,
      },
      image: {
        src: "/images/massage/river-flows-rueckenmassage.jpg",
        alt: "River Flows In You — Rücken-, Schulter- und Nackenmassage im LULLABY Düsseldorf",
        title: "River Flows In You · Rückenmassage in Düsseldorf",
      },
    },
    {
      id: "sensitiv-touch",
      name: "Sensitiv Touch",
      subtitle: "(trauma)sensible Begegnung · Thai Yoga",
      description: [
        "Wir alle tragen das menschliche Urbedürfnis in uns, gesehen, sicher gehalten und berührt zu werden. Oft bleibt diese Sehnsucht nach Nähe und nährender Berührung ungestillt. Körperarbeit funktioniert nicht auf Knopfdruck.",
        "Dein Körper hat gelernt, dich zu schützen: indem er anspannt, wenn es zu viel wird; indem er dich weniger spüren lässt, wenn der Schmerz zu groß ist; indem er dich weiter funktionieren lässt, auch wenn du müde bist. Diese Muster sind Ausdruck von Intelligenz, nicht von einem Defekt, der mal eben repariert wird.",
        "Was du in diesem 120-minütigen Rahmen erwarten kannst, ist ein Raum, in dem dein Körper langsam spüren darf: Jetzt ist er sicher. Wir nehmen uns ausreichend Zeit für ein Vorgespräch, ein Nachgespräch und Ruhephasen, um das Erlebte zu integrieren. Die Thai Yoga Massage findet voll bekleidet auf einer weichen Unterlage auf dem Boden statt.",
      ],
      prices: [{ duration: "120 Min.", price: "280,- €" }],
      cta: {
        label: "Termin anfragen",
        href: "/#contact",
      },
      image: {
        src: "/images/massage/sensitiv-touch.jpg",
        alt: "Sensitiv Touch — traumasensible Thai-Yoga-Begegnung im LULLABY Düsseldorf",
        title: "Sensitiv Touch · traumasensible Begegnung in Düsseldorf",
      },
    },
  ],
  disclaimer:
    "Meine Körperarbeit und Massagen sind Angebote zur Entspannung und zum Wohlbefinden (Wellness). Sie verstehen sich nicht als medizinische oder therapeutische Behandlung und ersetzen keine ärztliche oder heilkundliche Begleitung. Es werden keine Heilversprechen gegeben.",
  agb: {
    text: "Mit deiner Buchung stimmst du meinen AGB zu.",
    cta: { label: "AGB ansehen", href: "/agb" },
  },
};
