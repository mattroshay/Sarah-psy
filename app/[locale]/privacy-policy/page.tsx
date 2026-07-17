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

  return buildMetadata(locale as Locale, 'privacy-policy', {
    title: 'Privacy Policy | Sarah Cousin Roshay',
    description:
      'How personal data and cookies are handled on sarah-psy.com — data collected, retention, your rights, and cookie choices.',
  }, {
    title: 'Politique de confidentialité | Sarah Cousin Roshay',
    description:
      'Comment vos données personnelles et les cookies sont traités sur sarah-psy.com — données collectées, conservation, vos droits et vos choix.',
  })
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { locale } = await params
  if (!LOCALES.includes(locale as Locale)) notFound()

  const dict = await getDictionary(locale as Locale)
  return <LegalPage dict={dict.privacyPolicy} />
}
