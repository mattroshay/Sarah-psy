import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LOCALES, type Locale } from '@/lib/routes'
import { getDictionary } from '@/lib/i18n'
import { buildMetadata } from '@/lib/metadata'
import { jsonLdString } from '@/lib/jsonLd'
import { PageHeader } from '@/components/sections/PageHeader'
import { Banner } from '@/components/ui/Banner'

type Props = { params: Promise<{ locale: string }> }

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!LOCALES.includes(locale as Locale)) return {}

  return buildMetadata(locale as Locale, 'faq', {
    title: 'Questions & Price | CBT Therapy in Bordeaux & Online | Sarah Cousin Roshay',
    description:
      'Session fees and packages, plus answers on how online and in-person CBT therapy near Bordeaux works — languages, confidentiality, and booking a free discovery call.',
  }, {
    title: 'Questions & Tarifs | Thérapeute TCC à Bordeaux & en ligne | Sarah Cousin Roshay',
    description:
      'Tarifs des séances et forfaits, et réponses sur le déroulement de la TCC en ligne et en cabinet à Eysines (Bordeaux) — langues, confidentialité et appel découverte.',
  })
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params
  if (!LOCALES.includes(locale as Locale)) notFound()

  const dict = await getDictionary(locale as Locale)
  const { faq, cta } = dict
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_DISCOVERY_URL || `/${locale}/contact`

  // FAQPage structured data mirrors the visible Q&A verbatim (a Google
  // requirement: schema answers must match on-page content).
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
text: item.answerBullets?.length
  ? [item.answer, ...item.answerBullets.map((b) => `• ${b}`)].join('\n')
  : item.answer,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }}
      />
      <PageHeader title={faq.pageTitle} subtitle={faq.pageSubtitle} />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <dl className="flex flex-col gap-4">
          {faq.items.map((item, i) => (
            <details
              key={item.id}
              id={item.id}
              /* The page is now named after the fee, so don't make people click
                 to see it — the first question opens by default. */
              open={i === 0}
              className="scroll-mt-20 border border-border rounded-xl overflow-hidden group"
            >
              <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none select-none bg-warm hover:bg-sage-light transition-colors">
                <dt className="font-heading text-base font-bold text-charcoal pr-4">
                  {item.question}
                </dt>
                <span aria-hidden="true" className="text-sage shrink-0 group-open:rotate-180 transition-transform duration-200">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </summary>
              <dd className="px-6 pb-5 pt-3 text-charcoal leading-relaxed text-sm">
                <p>{item.answer}</p>
                {item.answerBullets && (
                  <ul className="mt-3 flex flex-col gap-1.5 list-disc pl-6">
                    {item.answerBullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </dd>
            </details>
          ))}
        </dl>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <Banner
          heading={cta.bookCall}
          body={cta.bookCallBody}
          buttonLabel={cta.bookCallButton}
          buttonHref={calendlyUrl}
          variant="sage"
        />
      </div>
    </>
  )
}
