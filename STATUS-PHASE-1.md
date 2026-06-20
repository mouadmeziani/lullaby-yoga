# LULLABY — Refactor Status & Open Items

_Last updated: 2026-06-20 · Branch: `refactor/phase-1-content` (not pushed)_

> ## ✅ ALL PHASES (0–5) COMPLETE THIS SESSION
> The full refactor is done and **`next build` passes** (11 static routes, no
> type/lint errors). Highlights:
> - **Phase 2 — Images:** 21 photos optimized (resize + compress; `next/image`
>   serves WebP/AVIF at runtime, no new deps) into `public/images/{hero,about,
>   studio,classes,massage,rental,gallery}/`. Old placeholder images removed.
> - **Phase 3 — Components:** every component now reads from `content/` (no
>   hardcoded copy/paths). New **`/massagen`** and **`/raum-mieten`** pages,
>   a homepage **Massage teaser**, and content-driven nav/footer with the new links.
> - **Phase 4 — Legal:** `datenschutz` & `impressum` render from `content/legal`
>   via a reusable `LegalArticle`; new **`/agb`** page (draft, `noindex`, with a
>   visible "Entwurf" notice).
> - **Phase 5 — QA:** `tsc` clean, `next build` green, all image paths verified
>   on disk, legal/draft pages set to `noindex`.
>
> **Nothing was pushed** — review on the branch, then `git push -u origin
> refactor/phase-1-content` and open a PR when happy. The **open items below
> (bio, AGB text, massage title, legal review) still stand** — they need Jasmina.

This is the running handoff doc. It records what's done, what's still missing
(especially content only Jasmina can supply), and the plan for the remaining phases.

---

## 🔑 The big finding

The new client material is **not** a copy-swap for the existing placeholder site.
It **re-positions the brand** and **adds two new business lines**:

- **Positioning shift:** from a generic "boutique yoga studio" (Vinyasa, Klangarbeit,
  1:1, Workshops) → a **nervous-system regulation / trauma-sensitive** space.
- **New offering 1 — Körperarbeit / Massagen** (4 priced services). This is the
  revenue core (Jasmina's own note: _"damit verdiene ich Geld"_).
- **New offering 2 — Raum mieten** (the ~30 m² room as a rentable space).

## ✅ Decisions locked (with you, 2026-06-20)

| # | Decision |
|---|---|
| 1 | **Classes:** replace the 6 generic placeholders with the **3 real Regulationsangebote** (Yin mit achtsamer Berührung · (trauma)sensibles Yoga · Endentspannung 45 min) + a "Kursplan" link to Eversports. |
| 2 | **Massagen & Raum mieten:** each gets its **own page** (`/massagen`, `/raum-mieten`); the homepage carries a short **Massage teaser**. (Delegated to me for UX/SEO.) |
| 3 | **About:** use the provided **"Über Lullaby"** space copy. Name/email/phone are confirmed correct. |
| 4 | **Booking:** stays on **Eversports** for the whole build. A custom booking backend (**Spring Boot**, to avoid Eversports' commission) is a **future phase**, out of scope now. |
| 5 | **Sequencing:** **phased** stages, each independently reviewable. |

---

## ✅ Done this session

### Phase 0 — Discovery & audit
- Cataloged 24 new photos (dimensions + sizes) → see `content/copy-mapping.md`.
- Read & extracted all 3 client `.docx` files + the original brief.
- Audited the live components and the legal pages.
- Confirmed the repo is a real git repo (GitHub `mouadmeziani/lullaby-yoga`, Vercel-hosted).

### Phase 1 — Content extraction (committed: `feat(content): extract typed content layer`)
- New `content/` layer, fully typed, **compiles clean (`tsc` exit 0)**.
- **No component was touched → the live site is visually unchanged.**
- Working on a feature branch — nothing pushed, easy to review or drop.

```
content/
├── types.ts            # interfaces for every section + legal docs
├── metadata.ts         # SEO re-positioned (regulation, Körperarbeit, trauma-sensitive)
├── sections/           # hero, about, classes, studio, massage*, rental*, bookingCTA, gallery, contact
├── legal/              # datenschutz, impressum, agb (DRAFT)
└── copy-mapping.md     # copy→component map + Phase-2 photo plan
```
\* `massage` and `rental` are new offerings with no prior section.

---

## ❌ What's MISSING (needs Jasmina, or a decision)

### Content gaps
1. **Personal bio of Jasmina.** The docs give an "Über Lullaby" text about the *space*,
   but **no personal "Über mich"** (her story, training, why trauma-sensitive work).
   The `Ich.jpeg` portrait exists, suggesting a personal bio is wanted. → **Ask Jasmina for ~2 short paragraphs.**
2. **Massage section title.** Her doc literally says _"TITEL fehlt"_. I used a placeholder
   **"Die Kunst der Berührung"** (from her own button label). → **Confirm or replace.**
3. **Soul Touch / River Flows photos.** No clearly-matching massage photo identified for these
   two services. → **Confirm which photo, or take one.**
4. **Class schedule / prices for classes.** The yoga classes have descriptions but no times/prices
   on-site (they point to Eversports). Confirm that's intended (vs. showing a schedule).
5. **Testimonials.** Original brief wanted Google reviews as testimonials — none provided yet.
   Currently the site only shows "5.0 auf Eversports". → **Provide 2–3 quotes if wanted.**

### Legal gaps (⚠️ I can draft/flag, I cannot certify — get a professional to review)
6. **AGB do not exist.** The massage copy says _"Mit deiner Buchung stimmst du meinen AGB zu.
   [AGB ansehen]"_ but no AGB text was provided. I scaffolded `content/legal/agb.ts` as a
   **clearly-marked draft with placeholders** so the link isn't dead — **it must be filled in
   and legally reviewed before publishing.**
7. **Massage / bodywork regulation.** The provided Wellness disclaimer ("keine medizinische
   Behandlung, keine Heilversprechen") is the standard way to stay out of Heilpraktiker territory,
   but **whether her paid bodywork needs any registration is a question for her/a lawyer.**
8. **Datenschutz/Impressum** are solid for a class-booking site; minor TODOs noted in the files
   for the new offerings. Update the "Stand:" date when content goes live.

---

## ⏭️ Phase plan (all now ✅ complete — kept for reference)

| Phase | Scope | Risk | Notes |
|---|---|---|---|
| **2 — Images** | Open/verify each photo, optimize the 3–6 MB originals, export to `public/images/<group>/`, repoint `image.src` in content. | Low | Decide: rely on `next/image` runtime optimization (no new deps) **or** add `sharp` as a one-off tool. I lean on `next/image` to honor "no dependency upgrades". |
| **3 — Component refactor** | Wire each component + `layout.tsx` metadata to `content/`. Build new `/massagen` & `/raum-mieten` pages + homepage massage teaser + nav links. | Medium | Visual parity for existing sections; new pages match the design system. |
| **4 — Legal pages** | Render datenschutz/impressum from `content/legal`. Add `/agb` page (pending real text). | Low–Med | Blocked on AGB text + legal review for publish. |
| **5 — QA** | Responsive pass, link check (CTAs/Eversports/legal), SEO/OG, a11y, `next build`. | Low | Go/no-go for deploy. |

### How to verify locally
```bash
cd Website/lullaby-yoga
npm run dev      # http://localhost:3000 — current live design, unchanged
npx tsc --noEmit # type-check (currently passes)
```

### Nav structure to resolve in Phase 3
Original brief asked for **max 4 nav points**. With two new pages we now have
Studio / Kurse / Massagen / Mieten / Kontakt + a Buchen CTA. Proposal: group under
an "Angebote" item or keep Massagen + Mieten as primary (they're revenue/SEO drivers).
→ decide in Phase 3.
