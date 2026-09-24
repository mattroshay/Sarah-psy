'use client'

import { useState } from 'react'
import type { ContactDict } from '@/lib/i18n/types'
import { useConsent, openConsentBanner } from './CookieConsent'
import { Button } from './Button'

export type BookingOptionKey = 'discovery' | 'online' | 'inPerson'

const OPTION_KEYS: BookingOptionKey[] = ['discovery', 'online', 'inPerson']

/** Keeps the placeholder and the embed the same height so granting consent
 * doesn't shift the page. */
const EMBED_MIN_HEIGHT = 620

interface BookingChooserProps {
  contact: ContactDict
  urls: Partial<Record<BookingOptionKey, string>>
}

export function BookingChooser({ contact, urls }: BookingChooserProps) {
  const [selected, setSelected] = useState<BookingOptionKey>('discovery')
  const consent = useConsent()
  const { booking } = contact
  const url = urls[selected]

  return (
    <section>
      <h2 className="font-heading text-2xl font-bold text-charcoal mb-6">
        {booking.heading}
      </h2>
      <div
        role="radiogroup"
        aria-label={booking.heading}
        className="grid sm:grid-cols-3 gap-4 mb-6"
      >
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
              {option.availability?.map((line) => (
                <span key={line} className="block text-sm text-muted mt-1">
                  {line}
                </span>
              ))}
            </button>
          )
        })}
      </div>
      {!url ? (
        <div className="rounded-xl border border-border bg-warm p-8 text-center text-muted text-sm">
          {contact.calendlyFallback}
        </div>
      ) : consent === undefined ? (
        // Consent is unknown until the client reads the cookie. Reserve the
        // space rather than flashing the placeholder then swapping in the embed.
        <div
          className="rounded-xl border border-border bg-warm"
          style={{ minHeight: EMBED_MIN_HEIGHT }}
        />
      ) : consent === 'granted' ? (
        <iframe
          key={url}
          src={`${url}?embed_type=Inline&hide_event_type_details=1`}
          title={booking.options[selected].title}
          className="w-full rounded-xl border border-border"
          style={{ minHeight: EMBED_MIN_HEIGHT }}
          loading="lazy"
        />
      ) : (
        // The Calendly embed sets its own third-party cookies, so it can't load
        // before consent. Refusing must not block booking: offer both accepting
        // and a direct link out to Calendly.
        <div
          className="rounded-xl border border-border bg-warm p-8 flex flex-col items-center justify-center text-center gap-5"
          style={{ minHeight: EMBED_MIN_HEIGHT }}
        >
          <p className="text-sm text-muted leading-relaxed max-w-md">
            {booking.consentRequired}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Button size="sm" variant="primary" onClick={openConsentBanner}>
              {booking.consentCta}
            </Button>
            <Button
              size="sm"
              variant="outline"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {booking.consentDirectLink}
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
