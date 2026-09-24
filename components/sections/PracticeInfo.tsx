import Image from 'next/image'
import type { ContactDict } from '@/lib/i18n/types'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Maison+Th%C3%A9rapeia+76+avenue+de+la+Lib%C3%A9ration+33320+Eysines'

interface PracticeInfoProps {
  practiceInfo: ContactDict['practiceInfo']
}

export function PracticeInfo({ practiceInfo }: PracticeInfoProps) {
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
        <address className="not-italic">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            /* The link text is an address, which doesn't say where the link
               goes — mapsCta supplies that for screen readers. */
            aria-label={`${practiceInfo.address} — ${practiceInfo.mapsCta}`}
            className="font-medium text-charcoal underline underline-offset-4 hover:text-charcoal/70 transition-colors"
          >
            {practiceInfo.address}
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
          width={1600}
          height={1878}
          sizes="(min-width: 768px) 25vw, 50vw"
          className="rounded-xl object-cover w-full h-full"
        />
        <Image
          src="/images/cabinet-bureau.jpg"
          alt={practiceInfo.photoAltInterior}
          width={1200}
          height={1600}
          sizes="(min-width: 768px) 25vw, 50vw"
          className="rounded-xl object-cover w-full h-full"
        />
      </div>
    </section>
  )
}

/**
 * Areas served — the honest catchment of the Eysines cabinet. Kept as one
 * section rather than a page per commune: near-identical pages for a single
 * practice are what Google's doorway-page policy targets. Mirrors `areaServed`
 * in the ProfessionalService JSON-LD.
 */
export function ServiceArea({
  practiceInfo,
}: {
  practiceInfo: ContactDict['practiceInfo']
}) {
  return (
    <section className="mt-16 rounded-2xl bg-warm border border-border px-6 py-8 sm:px-8">
      <h2 className="font-heading text-2xl font-bold text-charcoal mb-3">
        {practiceInfo.areaHeading}
      </h2>
      <p className="text-muted leading-relaxed max-w-2xl mb-5">
        {practiceInfo.areaIntro}
      </p>
      <ul className="flex flex-wrap gap-2">
        {practiceInfo.areaCommunes.map((commune) => (
          <li
            key={commune}
            className="rounded-full bg-white border border-border px-3 py-1.5 text-sm text-charcoal"
          >
            {commune}
          </li>
        ))}
      </ul>
    </section>
  )
}
