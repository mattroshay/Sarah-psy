import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LOCALES, type Locale } from '@/lib/routes'
import { getDictionary } from '@/lib/i18n'
import { buildMetadata } from '@/lib/metadata'
import { PageHeader } from '@/components/sections/PageHeader'
import { ContactPage } from '@/components/sections/ContactPage'

type Props = { params: Promise<{ locale: string }> }

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!LOCALES.includes(locale as Locale)) return {}

  return buildMetadata(locale as Locale, 'contact', {
    title: 'Contact | CBT Therapy in Bordeaux (Eysines) & Online | Sarah Cousin Roshay',
    description:
      'Book a free 15-minute discovery call, a 1-hour online session, or an in-person session in Eysines, near Bordeaux and Saint-Médard-en-Jalles. CBT in English & French.',
  }, {
    title: 'Contact | Thérapie TCC à Bordeaux (Eysines) & en ligne | Sarah Cousin Roshay',
    description:
      'Réservez un appel découverte gratuit de 15 minutes, une séance en visio ou en cabinet à Eysines, près de Bordeaux et Saint-Médard-en-Jalles. TCC en français et anglais.',
  })
}

export default async function ContactPageRoute({ params }: Props) {
  const { locale } = await params
  if (!LOCALES.includes(locale as Locale)) notFound()

  const dict = await getDictionary(locale as Locale)
  const { contact, forms } = dict

  return (
    <>
      <PageHeader title={contact.pageTitle} subtitle={contact.pageSubtitle} />
      <ContactPage
        contact={contact}
        forms={forms}
        formspreeEndpoint={process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT}
        discoveryCalendlyUrl={process.env.NEXT_PUBLIC_CALENDLY_DISCOVERY_URL}
        sessionCalendlyUrl={process.env.NEXT_PUBLIC_CALENDLY_SESSION_URL}
        inPersonCalendlyUrl={process.env.NEXT_PUBLIC_CALENDLY_INPERSON_URL}
      />
    </>
  )
}
