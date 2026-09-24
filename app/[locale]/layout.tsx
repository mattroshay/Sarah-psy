import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LOCALES, type Locale, getAlternatePath, getPublicSlug } from '@/lib/routes'
import { getDictionary } from '@/lib/i18n'
import { jsonLdString } from '@/lib/jsonLd'
import { Navigation } from '@/components/ui/Navigation'
import { Footer } from '@/components/ui/Footer'
import { CookieBanner, ConsentScripts } from '@/components/ui/CookieConsent'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.sarah-psy.com'
const HEADSHOT_URL = `${SITE_URL}/images/sarah-headshot.jpg`

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params

  if (!LOCALES.includes(locale as Locale)) return {}

  const currentPath = `/${locale}`
  const alternatePath = getAlternatePath(locale as Locale, currentPath)

  return {
    alternates: {
      canonical: `${SITE_URL}${currentPath}`,
      languages: {
        en: `${SITE_URL}${locale === 'en' ? currentPath : alternatePath}`,
        fr: `${SITE_URL}${locale === 'fr' ? currentPath : alternatePath}`,
        'x-default': `${SITE_URL}/en`,
      },
    },
  }
}

// Social/profile URLs strengthen entity recognition once they exist
// (e.g. LinkedIn, Google Business Profile). Set on Vercel when available.
const SAME_AS = [
  process.env.NEXT_PUBLIC_LINKEDIN_URL,
  process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL,
].filter((url): url is string => Boolean(url))

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      name: 'Sarah Cousin Roshay',
      url: SITE_URL,
      image: HEADSHOT_URL,
      // Empty strings are invalid values for these properties — omit instead
      ...(process.env.NEXT_PUBLIC_CONTACT_PHONE && {
        telephone: process.env.NEXT_PUBLIC_CONTACT_PHONE,
      }),
      ...(process.env.NEXT_PUBLIC_CONTACT_EMAIL && {
        email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
      }),
      ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
      address: {
        '@type': 'PostalAddress',
        streetAddress: '76 avenue de la Libération',
        addressLocality: 'Eysines',
        postalCode: '33320',
        addressRegion: 'Nouvelle-Aquitaine',
        addressCountry: 'FR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 44.88504,
        longitude: -0.65133,
      },
      // Keep in step with contact.practiceInfo.areaCommunes, which is the
      // visible version of this list on /contact.
      areaServed: [
        { '@type': 'City', name: 'Eysines' },
        { '@type': 'City', name: 'Saint-Médard-en-Jalles' },
        { '@type': 'City', name: 'Le Haillan' },
        { '@type': 'City', name: 'Mérignac' },
        { '@type': 'City', name: 'Bruges' },
        { '@type': 'City', name: 'Blanquefort' },
        { '@type': 'City', name: 'Le Taillan-Médoc' },
        { '@type': 'City', name: 'Saint-Aubin-de-Médoc' },
        { '@type': 'City', name: 'Bordeaux' },
        // Caudéran is a Bordeaux quartier, not a commune — Place, not City.
        { '@type': 'Place', name: 'Caudéran, Bordeaux' },
        { '@type': 'AdministrativeArea', name: 'Bordeaux Métropole' },
        'FR',
        'GB',
        'US',
        'BE',
        'CH',
        'AE',
      ],
      knowsLanguage: ['en', 'fr'],
      serviceType: 'Cognitive Behavioral Therapy',
      openingHours: ['Mo 09:00-16:00', 'Tu 09:00-16:00', 'Th 09:00-16:00', 'Fr 09:00-16:00'],
      priceRange: '60€–420€',
      currenciesAccepted: 'EUR',
      makesOffer: [
        {
          '@type': 'Offer',
          name: 'Individual Session',
          price: '60',
          priceCurrency: 'EUR',
          description: '60-minute individual CBT therapy session',
        },
        {
          '@type': 'Offer',
          name: '4-Session Package',
          price: '220',
          priceCurrency: 'EUR',
          description: 'Package of 4 CBT therapy sessions',
        },
        {
          '@type': 'Offer',
          name: '8-Session Package',
          price: '420',
          priceCurrency: 'EUR',
          description: 'Package of 8 CBT therapy sessions',
        },
      ],
    },
    {
      '@type': 'WebSite',
      name: 'Sarah Cousin Roshay',
      url: SITE_URL,
    },
    {
      '@type': 'Person',
      name: 'Sarah Cousin Roshay',
      jobTitle: 'CBT Therapist',
      url: SITE_URL,
      image: HEADSHOT_URL,
      knowsLanguage: ['en', 'fr'],
      ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
    },
  ],
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!LOCALES.includes(locale as Locale)) {
    notFound()
  }

  const dict = await getDictionary(locale as Locale)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      {/* GA + Calendly widget load only after the visitor accepts cookies */}
      <ConsentScripts gaId={process.env.NEXT_PUBLIC_GA4_ID} />
      <CookieBanner
        dict={dict.cookieConsent}
        privacyHref={`/${locale}/${getPublicSlug(locale as Locale, 'privacy-policy')}`}
      />
      <Navigation
        locale={locale as Locale}
        nav={dict.nav}
      />
      <main className="flex-1">{children}</main>
      <Footer
        locale={locale as Locale}
        nav={dict.nav}
        footer={dict.footer}
        contactEmail={process.env.NEXT_PUBLIC_CONTACT_EMAIL}
        contactPhone={process.env.NEXT_PUBLIC_CONTACT_PHONE}
      />
    </>
  )
}
