import type { LegalPageDict } from '@/lib/i18n/types'
import { PageHeader } from './PageHeader'

/** Shared renderer for the legal-notice and privacy-policy pages: a header
 * followed by heading + paragraphs (+ optional bullets) sections. */
export function LegalPage({ dict }: { dict: LegalPageDict }) {
  return (
    <>
      <PageHeader title={dict.pageTitle} subtitle={dict.pageSubtitle} />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 flex flex-col gap-10">
        {dict.sections.map((section) => (
          <div key={section.heading}>
            <h2 className="font-heading text-xl font-bold text-charcoal mb-3">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-charcoal leading-relaxed text-sm mb-3">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="flex flex-col gap-1.5 list-disc pl-6 text-charcoal leading-relaxed text-sm">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>
    </>
  )
}
