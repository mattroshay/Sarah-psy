# In-Person Sessions (Maison Thérapeia) + Booking Hub — Design

**Date:** 2026-07-07
**Status:** Approved (Matt, via background session)

## Context

Sarah now rents an office on Tuesdays at **Maison Thérapeia, 76 avenue de la Libération, 33320 Eysines** (entrance via impasse du Commerce) for in-person sessions. Online sessions continue Mondays, Thursdays and Fridays. A third Calendly event type exists for in-person bookings. The site is currently framed as online-only, with two Calendly URLs plumbed through env vars.

Calendly event URLs (confirmed via Calendly's public API):

- Discovery call: `https://calendly.com/sarahcousinroshay/discoverycall` (existing)
- Online session: `https://calendly.com/sarahcousinroshay/session` (existing)
- In-person session: `https://calendly.com/sarahcousinroshay/in-personsession_enpresentiel` (new)

## Decisions (approved)

1. **Booking UX:** on-site 3-way chooser on the contact page — three selectable cards above a single inline Calendly embed whose URL swaps with the selection. The generic Calendly landing page (`calendly.com/sarahcousinroshay`) is not used on the site. Sitewide Hero/Banner CTAs and the nav button are unchanged.
2. **Pricing:** in-person costs the same as online (60€; packages apply regardless of modality). No pricing structure changes.
3. **Placement:** office content lives on the contact page (practical-info block with photos) + footer schedule line. No dedicated cabinet page for now.

## Changes

### 1. Booking chooser (contact page)

- New client component `components/ui/BookingChooser.tsx`:
  - Props: `contact` dict slice, `options: { key, url? }[]` for discovery/online/in-person.
  - Renders three cards (radio-group semantics): title, duration/price hint, availability line (e.g. "Tuesdays · Eysines"). Discovery pre-selected.
  - Below: one inline Calendly iframe (`?embed_type=Inline&hide_event_type_details=1`, minHeight 620) whose `src` swaps on selection; keyed by URL so it remounts cleanly. Falls back to `calendlyFallback` text when the selected URL is missing.
- `components/sections/ContactPage.tsx`: replace the two side-by-side embed sections with `BookingChooser`; keep the message form column as-is. Gains `inPersonCalendlyUrl` prop.
- `app/[locale]/contact/page.tsx`: pass `process.env.NEXT_PUBLIC_CALENDLY_INPERSON_URL`.
- `.env.local` + Vercel env: add `NEXT_PUBLIC_CALENDLY_INPERSON_URL=https://calendly.com/sarahcousinroshay/in-personsession_enpresentiel`.

### 2. Practical-info block (contact page)

New section on the contact page under the booking grid, using Sarah's copy (from "Cabinet addition.docx"):

- EN: "I offer both in-person and online sessions, in French or English, depending on your preference." + bullets: Tuesdays in-person at Maison Thérapeia, Eysines (Bordeaux Metropolitan Area); Mondays, Thursdays, Fridays online.
- FR equivalent as written in the doc.
- Clickable address → Google Maps link (`https://www.google.com/maps/search/?api=1&query=Maison+Thérapeia+76+avenue+de+la+Libération+33320+Eysines`), plus "entrance via impasse du Commerce" note.
- Office photos rendered with `next/image`: building exterior + one interior shot (the fireplace/window angle, `Bureau Rosa Maison Therapeia.HEIC`). The second interior is converted and committed too, available if Sarah prefers it.

### 3. Images

Convert from Sarah's source files (HEIC/PNG) to web JPEGs in `public/images/`:

- `cabinet-maison-therapeia-exterieur.jpg` (from `Maison Therapeia exterieur.png`)
- `cabinet-bureau.jpg` and `cabinet-bureau-2.jpg` (from the two `Bureau Rosa*.HEIC`, **orientation corrected** — the HEICs render rotated 90° without EXIF handling)
- Max width ~1600px, JPEG quality ~80, consistent with existing images.

### 4. Footer

- Replace hardcoded English-only tagline (`Footer.tsx:41`) with i18n strings (new `FooterDict`): Sarah's new tagline + short schedule line — EN: "In-person: Maison Thérapeia, Eysines (Tuesdays) · Online sessions: Monday, Thursday, Friday"; FR: "Cabinet : Maison Thérapeia, Eysines (mardi) · Téléconsultation : lundi, jeudi, vendredi".

### 5. Copy pass (both dictionaries)

Minimal edits where online-only framing now conflicts:

- `howIHelp.howItWorks.fees.sessionLength`: sessions online **or in person at the Eysines office on Tuesdays**.
- `howIHelp.whoIWorkWith.closing` ("Since all sessions take place online…"): reword to cover both modalities.
- FAQ "How do online sessions work?": add a sentence about the Tuesday in-person option.
- FAQ "Where are you based…": mention the Eysines office (good for local SEO).
- `contact.pageSubtitle`: unchanged shape; chooser cards carry the modality info.
- Contact page SEO metadata: fix "20-minute" → "15-minute" and mention in-person/Eysines in the description.
- Testimonials untouched.

### 6. Local SEO / JSON-LD (`app/[locale]/layout.tsx`)

- Add `address` (`PostalAddress`: 76 avenue de la Libération, 33320 Eysines, FR) to the `ProfessionalService` node.
- Extend `areaServed` with `{ '@type': 'City', name: 'Eysines' }` and Bordeaux Métropole.
- `openingHours` already includes Tuesday — unchanged.
- Offers unchanged (same pricing both modalities).

## Out of scope

- Sitewide CTA behaviour, nav, pricing/fees values, dedicated cabinet page, blog content, Calendly landing page usage.

## Error handling

- Missing env var → chooser card still renders but shows the existing `calendlyFallback` message when selected (same pattern as today).
- `BookingChooser` degrades to the discovery embed if JS is disabled (server-rendered default selection).

## Testing / verification

- No test suite exists; verification = `npm run lint`, `npm run build`, then run dev server and visually verify contact page (both locales, mobile + desktop widths), footer, and JSON-LD output.
