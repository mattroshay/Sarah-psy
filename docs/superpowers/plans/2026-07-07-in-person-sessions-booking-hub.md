# In-Person Sessions + Booking Hub Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Sarah's in-person Tuesday sessions (Maison Thérapeia, Eysines) to the site and replace the contact page's two Calendly embeds with a 3-way booking chooser.

**Architecture:** All copy flows through the existing i18n dictionaries (`lib/i18n/{types,en,fr}.ts`). A new client component `BookingChooser` owns the card selection state and renders one swapping Calendly iframe; the contact page stays a server component. Office info is a new server-rendered `PracticeInfo` section with `next/image` photos. JSON-LD gains a physical address.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind v4, no test framework (verification = `npm run lint` + `npm run build` + visual check via dev server).

## Global Constraints

- Spec: `docs/superpowers/specs/2026-07-07-in-person-sessions-booking-hub-design.md`
- Address (verbatim): `Maison Thérapeia — 76 avenue de la Libération, 33320 Eysines`; entrance via impasse du Commerce
- New Calendly URL: `https://calendly.com/sarahcousinroshay/in-personsession_enpresentiel`, env var `NEXT_PUBLIC_CALENDLY_INPERSON_URL`
- Prices come from `lib/fees.ts` `FEES` constants — never hardcode `60€` in dictionary strings
- Sitewide CTAs, nav, pricing values, testimonials: unchanged
- Design tokens in use: `text-charcoal`, `text-muted`, `border-border`, `bg-warm`, `font-heading`
- Every commit message ends with `Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>`

---

### Task 1: Office photos

**Files:**
- Create: `public/images/cabinet-maison-therapeia-exterieur.jpg`, `public/images/cabinet-bureau.jpg`, `public/images/cabinet-bureau-2.jpg`

**Interfaces:**
- Produces: the three image paths above, max width 1600px, JPEG q80, upright orientation. Task 4 references `cabinet-maison-therapeia-exterieur.jpg` and `cabinet-bureau.jpg` (fireplace/window interior = `Bureau Rosa Maison Therapeia.HEIC`).

- [ ] **Step 1: Convert sources**

```bash
SRC="/Users/mattroshay/Library/Mobile Documents/com~apple~CloudDocs/M&S/Sarah website"
cd public/images
sips -s format jpeg -s formatOptions 80 --resampleWidth 1600 "$SRC/Maison Therapeia exterieur.png" --out cabinet-maison-therapeia-exterieur.jpg
sips -s format jpeg -s formatOptions 80 --resampleHeight 1600 "$SRC/Bureau Rosa Maison Therapeia.HEIC" --out cabinet-bureau.jpg
sips -s format jpeg -s formatOptions 80 --resampleHeight 1600 "$SRC/Bureau Rosa.HEIC" --out cabinet-bureau-2.jpg
```

- [ ] **Step 2: Verify orientation visually** (Read each JPEG). The HEICs render rotated 90° when EXIF orientation is dropped; if an image is sideways, fix with `sips -r 90` (or `-r -90`) and re-check until upright: window/floor at bottom, ceiling at top.

- [ ] **Step 3: Record final pixel dimensions** (`sips -g pixelWidth -g pixelHeight *.jpg`) — Task 4 needs them for `next/image` width/height props.

- [ ] **Step 4: Commit** — `git add public/images/cabinet-*.jpg && git commit -m "Add Maison Thérapeia office photos"`

---

### Task 2: i18n — types and dictionaries

**Files:**
- Modify: `lib/i18n/types.ts` (ContactDict :127-153, Dictionary :166-177)
- Modify: `lib/i18n/en.ts`, `lib/i18n/fr.ts`

**Interfaces:**
- Produces: `ContactDict.booking` (heading + options.discovery/online/inPerson each {title, detail, availability}), `ContactDict.practiceInfo` ({heading, intro, bullets: string[], entranceNote, mapsCta, photoAltExterior, photoAltInterior}), `Dictionary.footer: FooterDict` ({schedule}). Removes `calendlyDiscoveryHeading/Description`, `calendlySessionHeading/Description` (keeps `calendlyFallback`).

- [ ] **Step 1: types.ts** — replace the four `calendly*Heading/Description` fields in `ContactDict` with:

```ts
  booking: {
    heading: string
    options: {
      discovery: { title: string; detail: string; availability: string }
      online: { title: string; detail: string; availability: string }
      inPerson: { title: string; detail: string; availability: string }
    }
  }
  practiceInfo: {
    heading: string
    intro: string
    bullets: string[]
    entranceNote: string
    mapsCta: string
    photoAltExterior: string
    photoAltInterior: string
  }
```

and add to the file + `Dictionary`:

```ts
export interface FooterDict {
  schedule: string
}
```

- [ ] **Step 2: en.ts** — in `contact`, replace the four calendly keys with:

```ts
    booking: {
      heading: "Book an appointment",
      options: {
        discovery: {
          title: "Discovery call",
          detail: "15 min · Free",
          availability: "Online",
        },
        online: {
          title: "Online session",
          detail: `1 hour · ${FEES.singleSession}€`,
          availability: "Monday · Thursday · Friday",
        },
        inPerson: {
          title: "In-person session",
          detail: `1 hour · ${FEES.singleSession}€`,
          availability: "Tuesdays · Maison Thérapeia, Eysines",
        },
      },
    },
    practiceInfo: {
      heading: "Practical information",
      intro:
        "I offer both in-person and online sessions, in French or English, depending on your preference.",
      bullets: [
        "Tuesdays: in-person sessions at Maison Thérapeia, Eysines (Bordeaux Metropolitan Area)",
        "Mondays, Thursdays and Fridays: online sessions, available from anywhere",
      ],
      entranceNote: "Entrance via the impasse du Commerce.",
      mapsCta: "Open in Google Maps",
      photoAltExterior: "Maison Thérapeia — the practice building in Eysines",
      photoAltInterior: "The consultation room at Maison Thérapeia",
    },
```

plus a top-level `footer` dict:

```ts
  footer: {
    schedule:
      "In-person: Maison Thérapeia, Eysines (Tuesdays) · Online: Monday, Thursday, Friday",
  },
```

Copy edits (EN): `howIHelp.whoIWorkWith.closing` → `"Sessions take place online — accessible wherever you are — or in person at my office in Eysines, near Bordeaux, on Tuesdays."`; `howIHelp.howItWorks.fees.sessionLength` → `"Sessions typically last 45 to 60 minutes and take place via secure video consultation, or in person at my office in Eysines (Maison Thérapeia) on Tuesdays."`; FAQ "How do online sessions work?" — append `" If you prefer to meet face to face, I also see clients in person at Maison Thérapeia in Eysines (Bordeaux) on Tuesdays."`; FAQ "Where are you based…" — start the answer with `"I'm based near Bordeaux, France, and see clients in person at my office in Eysines on Tuesdays. For online sessions, I work flexibly across European time zones and overlapping US hours."` (replacing the first two sentences).

- [ ] **Step 3: fr.ts** — same structure:

```ts
    booking: {
      heading: "Réserver un rendez-vous",
      options: {
        discovery: {
          title: "Appel découverte",
          detail: "15 min · Gratuit",
          availability: "En visio",
        },
        online: {
          title: "Séance en visio",
          detail: `1 heure · ${FEES.singleSession}€`,
          availability: "Lundi · Jeudi · Vendredi",
        },
        inPerson: {
          title: "Séance en présentiel",
          detail: `1 heure · ${FEES.singleSession}€`,
          availability: "Mardi · Maison Thérapeia, Eysines",
        },
      },
    },
    practiceInfo: {
      heading: "Infos pratiques",
      intro:
        "Je propose des séances en présentiel et en téléconsultation, en français ou en anglais selon votre préférence.",
      bullets: [
        "Mardi : consultations en cabinet à la Maison Thérapeia, Eysines (Bordeaux Métropole)",
        "Lundi, jeudi et vendredi : consultations en téléconsultation, où que vous soyez",
      ],
      entranceNote: "L'entrée se fait par l'impasse du Commerce.",
      mapsCta: "Ouvrir dans Google Maps",
      photoAltExterior: "La Maison Thérapeia — le cabinet à Eysines",
      photoAltInterior: "Le bureau de consultation à la Maison Thérapeia",
    },
```

```ts
  footer: {
    schedule:
      "Cabinet : Maison Thérapeia, Eysines (mardi) · Téléconsultation : lundi, jeudi, vendredi",
  },
```

Copy edits (FR): `whoIWorkWith.closing` → `"Les séances ont lieu en ligne — accessibles où que vous soyez — ou en présentiel le mardi à mon cabinet d'Eysines, près de Bordeaux."`; `fees.sessionLength` → `"Les séances durent généralement entre 45 et 60 minutes et se déroulent en visioconférence sécurisée, ou en présentiel le mardi à mon cabinet d'Eysines (Maison Thérapeia)."`; FAQ 1 — append `" Si vous préférez un accompagnement en présentiel, je reçois également au cabinet, à la Maison Thérapeia à Eysines (Bordeaux Métropole), le mardi."`; FAQ 3 — start with `"Je suis basée près de Bordeaux et je reçois en cabinet à Eysines le mardi. Pour les séances en visio, je propose des horaires adaptés aux fuseaux européens ainsi qu'aux horaires américains qui se chevauchent."` (replacing the first sentence).

- [ ] **Step 4: Verify** — `npx tsc --noEmit` fails only where components still use removed keys (expected: `ContactPage.tsx`). That's fixed in Task 3/4 — hold the commit until the build is green there, or commit types+dicts together with Task 3 if preferred. Preferred: commit at end of Task 4 alongside component changes so master-style atomicity holds (`git commit -m "Add in-person session copy and booking i18n"` is fine as a joint commit with Task 3–4 files if splitting cleanly is awkward).

---

### Task 3: BookingChooser component

**Files:**
- Create: `components/ui/BookingChooser.tsx`

**Interfaces:**
- Consumes: `ContactDict` from Task 2.
- Produces: `BookingChooser({ contact, urls })` where `urls: Partial<Record<'discovery' | 'online' | 'inPerson', string>>`.

- [ ] **Step 1: Write the component**

```tsx
'use client'

import { useState } from 'react'
import type { ContactDict } from '@/lib/i18n/types'

export type BookingOptionKey = 'discovery' | 'online' | 'inPerson'

const OPTION_KEYS: BookingOptionKey[] = ['discovery', 'online', 'inPerson']

interface BookingChooserProps {
  contact: ContactDict
  urls: Partial<Record<BookingOptionKey, string>>
}

export function BookingChooser({ contact, urls }: BookingChooserProps) {
  const [selected, setSelected] = useState<BookingOptionKey>('discovery')
  const { booking } = contact
  const url = urls[selected]

  return (
    <section>
      <h2 className="font-heading text-2xl font-bold text-charcoal mb-6">
        {booking.heading}
      </h2>
      <div role="radiogroup" aria-label={booking.heading} className="grid sm:grid-cols-3 gap-4 mb-6">
        {OPTION_KEYS.map((key) => {
          const option = booking.options[key]
          const isSelected = key === selected
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelected(key)}
              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'border-charcoal bg-warm'
                  : 'border-border hover:border-charcoal/40'
              }`}
            >
              <span className="block font-heading font-bold text-charcoal">
                {option.title}
              </span>
              <span className="block text-sm text-muted mt-1">{option.detail}</span>
              <span className="block text-sm text-muted mt-1">
                {option.availability}
              </span>
            </button>
          )
        })}
      </div>
      {url ? (
        <iframe
          key={url}
          src={`${url}?embed_type=Inline&hide_event_type_details=1`}
          title={booking.options[selected].title}
          className="w-full rounded-xl border border-border"
          style={{ minHeight: 620 }}
          loading="lazy"
        />
      ) : (
        <div className="rounded-xl border border-border bg-warm p-8 text-center text-muted text-sm">
          {contact.calendlyFallback}
        </div>
      )}
    </section>
  )
}
```

---

### Task 4: Contact page rework (chooser + practice info + metadata)

**Files:**
- Create: `components/sections/PracticeInfo.tsx`
- Modify: `components/sections/ContactPage.tsx` (replace the two embed sections)
- Modify: `app/[locale]/contact/page.tsx` (env prop + metadata fix)

**Interfaces:**
- Consumes: `BookingChooser` (Task 3), i18n keys (Task 2), images (Task 1).
- Produces: `ContactPage` prop rename — `discoveryCalendlyUrl/sessionCalendlyUrl` stay, adds `inPersonCalendlyUrl?: string`.

- [ ] **Step 1: PracticeInfo.tsx**

```tsx
import Image from 'next/image'
import type { ContactDict } from '@/lib/i18n/types'

const ADDRESS = 'Maison Thérapeia — 76 avenue de la Libération, 33320 Eysines'
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Maison+Th%C3%A9rapeia+76+avenue+de+la+Lib%C3%A9ration+33320+Eysines'

export function PracticeInfo({ practiceInfo }: { practiceInfo: ContactDict['practiceInfo'] }) {
  return (
    <section className="mt-16 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="font-heading text-2xl font-bold text-charcoal mb-4">
          {practiceInfo.heading}
        </h2>
        <p className="text-muted mb-4">{practiceInfo.intro}</p>
        <ul className="list-disc list-inside text-muted space-y-2 mb-6">
          {practiceInfo.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <address className="not-italic text-charcoal">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4 hover:text-charcoal/70 transition-colors"
          >
            {ADDRESS}
          </a>
          <span className="block text-sm text-muted mt-1">
            {practiceInfo.entranceNote}
          </span>
        </address>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Image
          src="/images/cabinet-maison-therapeia-exterieur.jpg"
          alt={practiceInfo.photoAltExterior}
          width={W1}
          height={H1}
          className="rounded-xl object-cover w-full h-full"
        />
        <Image
          src="/images/cabinet-bureau.jpg"
          alt={practiceInfo.photoAltInterior}
          width={W2}
          height={H2}
          className="rounded-xl object-cover w-full h-full"
        />
      </div>
    </section>
  )
}
```

(`W1/H1/W2/H2` = the actual pixel dimensions recorded in Task 1 Step 3.)

- [ ] **Step 2: ContactPage.tsx** — replace the `lg:col-span-2 grid…` block (lines 36-89) with the chooser, append `PracticeInfo`:

```tsx
import type { ContactDict, FormsDict } from '@/lib/i18n/types'
import { ContactForm } from '@/components/ui/ContactForm'
import { BookingChooser } from '@/components/ui/BookingChooser'
import { PracticeInfo } from '@/components/sections/PracticeInfo'

interface ContactPageProps {
  contact: ContactDict
  forms: FormsDict
  formspreeEndpoint?: string
  discoveryCalendlyUrl?: string
  sessionCalendlyUrl?: string
  inPersonCalendlyUrl?: string
}

export function ContactPage({
  contact,
  forms,
  formspreeEndpoint,
  discoveryCalendlyUrl,
  sessionCalendlyUrl,
  inPersonCalendlyUrl,
}: ContactPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="grid lg:grid-cols-3 gap-12">
        <section className="lg:col-span-1">
          <h2 className="font-heading text-2xl font-bold text-charcoal mb-6">
            {contact.formHeading}
          </h2>
          <ContactForm contact={contact} forms={forms} endpoint={formspreeEndpoint} />
        </section>
        <div className="lg:col-span-2">
          <BookingChooser
            contact={contact}
            urls={{
              discovery: discoveryCalendlyUrl,
              online: sessionCalendlyUrl,
              inPerson: inPersonCalendlyUrl,
            }}
          />
        </div>
      </div>
      <PracticeInfo practiceInfo={contact.practiceInfo} />
    </div>
  )
}
```

- [ ] **Step 3: contact/page.tsx** — pass `inPersonCalendlyUrl={process.env.NEXT_PUBLIC_CALENDLY_INPERSON_URL}`; fix metadata: EN description → `"Book a free 15-minute discovery call, a 1-hour online session, or an in-person session in Eysines (Bordeaux) — or send a message. CBT therapy in English & French."`, FR description → `"Réservez un appel découverte gratuit de 15 minutes, une séance en visio ou en cabinet à Eysines (Bordeaux) — ou envoyez un message. Thérapie TCC en français et anglais."`

- [ ] **Step 4: Verify** — `npm run lint` (no new errors) and `npm run build` (green).

- [ ] **Step 5: Commit** — i18n + components together: `git commit -m "Add 3-way booking chooser and practice info to contact page"`

---

### Task 5: Footer schedule line + JSON-LD address

**Files:**
- Modify: `components/ui/Footer.tsx` (:7-14 props, :40-42 tagline block)
- Modify: `app/[locale]/layout.tsx` (:42-95 jsonLd, :126-131 Footer render)

**Interfaces:**
- Consumes: `FooterDict` from Task 2.

- [ ] **Step 1: Footer.tsx** — add `footer: FooterDict` prop (import type), render the schedule under the tagline:

```tsx
          <p className="text-sm text-white/60 leading-relaxed max-w-xs">
            Bilingual CBT therapist online — English & French.
          </p>
          <p className="text-sm text-white/60 leading-relaxed max-w-sm">
            {footer.schedule}
          </p>
```

- [ ] **Step 2: layout.tsx** — pass `footer={dict.footer}` to `<Footer>`; in the `ProfessionalService` node add after `email`:

```ts
      address: {
        '@type': 'PostalAddress',
        streetAddress: '76 avenue de la Libération',
        addressLocality: 'Eysines',
        postalCode: '33320',
        addressCountry: 'FR',
      },
```

and change `areaServed` to:

```ts
      areaServed: [
        { '@type': 'City', name: 'Eysines' },
        { '@type': 'AdministrativeArea', name: 'Bordeaux Métropole' },
        'FR', 'GB', 'US', 'BE', 'CH',
      ],
```

- [ ] **Step 3: Verify + commit** — `npm run build`; `git commit -m "Add footer schedule line and Eysines address to structured data"`

---

### Task 6: Env plumbing + end-to-end verification

**Files:**
- Modify: `.env.local.example`; create worktree `.env.local` (copied from main checkout + new var); Vercel env via CLI.

- [ ] **Step 1:** Add to `.env.local.example` under the Calendly block: `NEXT_PUBLIC_CALENDLY_INPERSON_URL=https://calendly.com/sarahcousinroshay/in-personsession_enpresentiel`. Copy main checkout's `.env.local` into the worktree and append the same line (worktrees don't inherit gitignored files).

- [ ] **Step 2:** Add the var to Vercel for all environments: `printf 'https://calendly.com/sarahcousinroshay/in-personsession_enpresentiel' | vercel env add NEXT_PUBLIC_CALENDLY_INPERSON_URL production` (repeat for `preview`, `development`), run from the linked main checkout.

- [ ] **Step 3:** `npm run dev` in the worktree; screenshot/verify `/en/contact` and `/fr/contact` (chooser cards, embed swap, practice info block with photos), footer on `/en` and `/fr`, and `curl -s localhost:3000/en | grep -o 'PostalAddress'` for JSON-LD.

- [ ] **Step 4:** Commit `.env.local.example` change: `git commit -m "Document in-person Calendly env var"`

---

### Task 7: Ship

- [ ] **Step 1:** `git push -u origin feature/in-person-sessions-booking-hub`
- [ ] **Step 2:** `gh pr create --draft` with summary of the feature, screenshots from Task 6, and a note that the Vercel env var was added.
