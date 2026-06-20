# Copy & Photo Mapping — LULLABY

> **Update 2026-06-20 — Phases 2–5 complete.** All content is wired into the
> components; photos are optimized into `public/images/<group>/` and referenced
> from `content/`. New pages `/massagen`, `/raum-mieten`, `/agb` are live in the
> build. `next build` passes (11 static routes). The tables below reflect the
> original plan; everything marked ⏳ "wire" is now done.


Single source of truth for: which copy feeds which component, and which photo
each section should use. Status legend: ✅ done · 🔄 in progress · ⏳ pending.

## Content → Component map

| Section | Route / Component | Copy source | Content file | Status |
|---|---|---|---|---|
| Hero | `app/components/Hero.tsx` | LULLABY.docx (headline) | `sections/hero.ts` | ✅ extracted · ⏳ wire (Phase 3) |
| Über Lullaby | `app/components/About.tsx` | LULLABY.docx ("Über Lullaby") | `sections/about.ts` | ✅ extracted · ⏳ wire |
| Regulationsangebote | `app/components/Classes.tsx` | LULLABY.docx ("Regulationsangebote") | `sections/classes.ts` | ✅ extracted (3 classes replace 6 placeholders) · ⏳ wire |
| Studio | `app/components/Studio.tsx` | Lullaby Mieten.docx + LULLABY.docx | `sections/studio.ts` | ✅ extracted · ⏳ wire |
| Booking CTA | `app/components/BookingCTA.tsx` | existing (Eversports) | `sections/bookingCTA.ts` | ✅ extracted · ⏳ wire |
| Galerie | `app/components/Gallery.tsx` | existing | `sections/gallery.ts` | ✅ extracted · ⏳ new photos (Phase 2) |
| Kontakt | `app/components/Contact.tsx` | existing (details confirmed) | `sections/contact.ts` | ✅ extracted · ⏳ wire |
| **Massagen** (NEW) | `app/massagen/page.tsx` (new) + homepage teaser | Körperarbeit Massage Angebot.docx | `sections/massage.ts` | ✅ extracted · ⏳ build page (Phase 3) |
| **Raum mieten** (NEW) | `app/raum-mieten/page.tsx` (new) | Lullaby Mieten.docx | `sections/rental.ts` | ✅ extracted · ⏳ build page |
| Metadata/SEO | `app/layout.tsx` | re-positioning | `metadata.ts` | ✅ extracted · ⏳ wire |
| Datenschutz | `app/datenschutz/page.tsx` | existing | `legal/datenschutz.ts` | ✅ extracted · ⏳ wire (Phase 4) |
| Impressum | `app/impressum/page.tsx` | existing | `legal/impressum.ts` | ✅ extracted · ⏳ wire |
| **AGB** (NEW) | `app/agb/page.tsx` (new) | ❌ none provided | `legal/agb.ts` (DRAFT) | ⚠️ needs Jasmina + legal review |

## Photo mapping (Phase 2 targets)

Content files currently point at the **existing** `/images/*.jpg` so nothing breaks.
Phase 2 will export optimized versions of the new photos to `public/images/<group>/`
and repoint each `image.src`. Content below is **inferred from filename + dimensions**
and must be confirmed by opening each photo visually (first Phase-2 task).

| Target slot | Intended new source | Dim | Notes |
|---|---|---|---|
| Hero | `lullaraum.JPG` or `lullathai.jpg` | 2000×1500 / 5189×3651 | Landscape candidates are scarce; most photos are portrait. Downsize 6 MB original. |
| About / Jasmina | `Ich.jpeg` | 3072×4096 | Clearly a personal portrait. |
| Studio | `lullaraum.JPG` | 2000×1500 | The room itself. |
| Class · Yin | `schatten.jpeg` / `lullas*` | — | Calm, grounded. |
| Class · trauma-sensitive | `trauma.jpg` / `Trauma.jpeg` | 3551×5152 | Downsize 6 MB original. |
| Class · Endentspannung | `lullas2.jpg` | 1080×1440 | Restful. |
| Massage · Healing Waves | `lullathai.jpg` / `TY.JPG` | huge | Thai Yoga on floor. Downsize. |
| Massage · Soul Touch | `lullatouch.jpg` / `hände webseite.jpg` | — | Oil/touch. `hände webseite` = hand-picked for site. |
| Massage · River Flows | dedicated back/oil photo | — | May be missing — flag. |
| Massage · Sensitiv Touch | `trauma.jpg` | 3551×5152 | Trauma-sensitive. |
| Rental | `lullaraum.JPG` | 2000×1500 | Room. |
| Gallery (7–8) | `lullas1–4`, `lullaby1–2`, `lulla.JPG`, `7899da3d…`, `hände.jpg`, `lulla hand.jpg`, `schatten.jpeg` | mixed | Variety of studio life. |
| Logo / misc | `Assets/Pictures/Lullaby Logo/` | — | Already have `/images/logo.png`. |

### Photo notes
- `hände webseite.jpg` and `IMG_5489 (1).jpg` are identical dimensions/size — likely duplicates.
- Originals over ~3 MB (`lullathai` 6 MB, `trauma` 6 MB, `TY` 4.9 MB) **must** be downsized before web use.
- Unverified without opening: `IMG_9132.PNG`, `IMG_0053.jpg`, `0039f006…`, `46d28005…`.
- No clear dedicated "Soul Touch oil massage" or "River Flows back massage" shot identified yet — may be a gap.
