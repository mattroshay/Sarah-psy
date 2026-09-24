import type { ContactDict, FormsDict } from '@/lib/i18n/types'
import { ContactForm } from '@/components/ui/ContactForm'
import { BookingChooser } from '@/components/ui/BookingChooser'
import { PracticeInfo, ServiceArea } from '@/components/sections/PracticeInfo'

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
      {/* Form + Booking Grid */}
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Form - spans 1 column on desktop, full width on mobile */}
        <section className="lg:col-span-1">
          <h2 className="font-heading text-2xl font-bold text-charcoal mb-6">
            {contact.formHeading}
          </h2>
          <ContactForm
            contact={contact}
            forms={forms}
            endpoint={formspreeEndpoint}
          />
        </section>

        {/* Booking chooser - spans 2 columns on desktop, full width on mobile */}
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
      <ServiceArea practiceInfo={contact.practiceInfo} />
    </div>
  )
}
