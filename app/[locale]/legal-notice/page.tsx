import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LOCALES, type Locale } from '@/lib/routes'
import { getDictionary } from '@/lib/i18n'
import { buildMetadata } from '@/lib/metadata'
import { LegalPage } from '@/components/sections/LegalPage'

type Props = { params: Promise<{ locale: string }> }

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!LOCALES.includes(locale as Locale)) return {}

  return buildMetadata(locale as Locale, 'legal-notice', {
    title: 'Legal Notice | Sarah Cousin Roshay',
    description:
      'Legal notice for sarah-psy.com — publisher, hosting, and intellectual-property information.',
  }, {
    title: 'Mentions légales | Sarah Cousin Roshay',
    description:
      'Mentions légales de sarah-psy.com — éditeur, hébergement et propriété intellectuelle.',
  })
}

export default async function LegalNoticePage({ params }: Props) {
  const { locale } = await params
  if (!LOCALES.includes(locale as Locale)) notFound()

  const dict = await getDictionary(locale as Locale)
  return <LegalPage dict={dict.legalNotice} />
}
