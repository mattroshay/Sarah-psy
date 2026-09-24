'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import Script from 'next/script'
import { GoogleAnalytics } from '@next/third-parties/google'
import type { CookieConsentDict } from '@/lib/i18n/types'
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_OPEN_EVENT,
  getStoredConsent,
  setStoredConsent,
  type ConsentValue,
} from '@/lib/consent'
import { Button } from './Button'

function subscribeToConsent(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange)
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange)
}

/** Server render has no cookie access, so the server snapshot is a distinct
 * "unknown" state — components render nothing until the client takes over. */
const getServerConsent = () => undefined

/** Tracks the stored consent value, staying in sync across components via the
 * consent-change window event. `undefined` = unknown (SSR/hydration).
 * Exported so consent-gated embeds elsewhere (e.g. the Calendly iframe in
 * BookingChooser) read the same store rather than duplicating the wiring. */
export function useConsent(): ConsentValue | null | undefined {
  return useSyncExternalStore(subscribeToConsent, getStoredConsent, getServerConsent)
}

/** Re-opens the consent banner from anywhere. */
export function openConsentBanner(): void {
  window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT))
}

/**
 * Consent banner (CNIL-compliant: no tracker loads before a choice, refusing
 * is as easy as accepting, choice is revocable via the footer link).
 */
export function CookieBanner({
  dict,
  privacyHref,
}: {
  dict: CookieConsentDict
  privacyHref: string
}) {
  const consent = useConsent()
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    const onOpen = () => setReopened(true)
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen)
  }, [])

  const visible = reopened || consent === null
  if (!visible) return null

  const choose = (value: ConsentValue) => {
    const previous = getStoredConsent()
    setStoredConsent(value)
    setReopened(false)
    // Withdrawing consent must actually stop the trackers: GA is already
    // loaded on this page, so a reload (with the new cookie) is what makes
    // the withdrawal effective.
    if (previous === 'granted' && value === 'denied') {
      window.location.reload()
    }
  }

  return (
    <div
      role="region"
      aria-label={dict.ariaLabel}
      className="fixed inset-x-0 bottom-0 z-50 bg-charcoal text-white px-4 sm:px-6 py-5 shadow-[0_-4px_16px_rgba(0,0,0,0.2)]"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
        <p className="text-sm text-white/80 leading-relaxed flex-1 text-center sm:text-left">
          {dict.message}{' '}
          <a href={privacyHref} className="underline hover:text-white">
            {dict.learnMore}
          </a>
        </p>
        <div className="flex gap-3 shrink-0">
          <Button size="sm" variant="outline" className="border-white/60 text-white hover:bg-white/10 focus-visible:outline-white" onClick={() => choose('denied')}>
            {dict.refuse}
          </Button>
          <Button size="sm" variant="white" onClick={() => choose('granted')}>
            {dict.accept}
          </Button>
        </div>
      </div>
    </div>
  )
}

/**
 * Loads the consent-gated third-party scripts (GA4, Calendly popup widget)
 * only once the visitor has accepted. Without consent the site stays fully
 * functional: CalendlyButton falls back to opening calendly.com in a new tab
 * when the widget script is absent.
 */
export function ConsentScripts({ gaId }: { gaId?: string }) {
  const consent = useConsent()

  if (consent !== 'granted') return null

  return (
    <>
      {gaId && <GoogleAnalytics gaId={gaId} />}
      <link
        rel="stylesheet"
        href="https://assets.calendly.com/assets/external/widget.css"
        precedence="default"
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />
    </>
  )
}

/** Footer link that re-opens the consent banner so the choice can be changed
 * at any time (required for valid consent withdrawal). */
export function ManageCookiesButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={openConsentBanner}
      className="text-white/40 hover:text-white/70 underline transition-colors"
    >
      {label}
    </button>
  )
}
