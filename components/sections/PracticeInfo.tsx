import Image from 'next/image'
import type { ContactDict } from '@/lib/i18n/types'

const ADDRESS = 'Maison Thérapeia — 76 avenue de la Libération, 33320 Eysines'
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
            className="font-medium text-charcoal underline underline-offset-4 hover:text-charcoal/70 transition-colors"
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
