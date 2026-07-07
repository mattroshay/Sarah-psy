'use client'

import { useState } from 'react'
import type { ContactDict } from '@/lib/i18n/types'

export type BookingOptionKey = 'discovery' | 'online' | 'inPerson'

const OPTION_KEYS: BookingOptionKey[] = ['discovery', 'online', 'inPerson']

interface BookingChooserProps {
  contact: ContactDict
  urls: Partial<Record<BookingOptionKey, string>>
}

export function BookingChooser({ contact, urls }: BookingChooserProps) {
  const [selected, setSelected] = useState<BookingOptionKey>('discovery')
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
      {url ? (
        <iframe
          key={url}
          src={`${url}?embed_type=Inline&hide_event_type_details=1`}
          title={booking.options[selected].title}
          className="w-full rounded-xl border border-border"
          style={{ minHeight: 620 }}
          loading="lazy"
        />
      ) : (
        <div className="rounded-xl border border-border bg-warm p-8 text-center text-muted text-sm">
          {contact.calendlyFallback}
        </div>
      )}
    </section>
  )
}
