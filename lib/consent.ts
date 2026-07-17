/** Cookie storing the visitor's cookie-consent choice. First-party, readable
 * client-side only (no server logic depends on it). CNIL recommends the choice
 * itself be kept ~6 months before re-asking. */
export const CONSENT_COOKIE_NAME = 'cookie-consent'

/** 6 months, per CNIL recommendation on consent validity. */
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 182

export type ConsentValue = 'granted' | 'denied'

/** Fired on window whenever the stored consent changes. */
export const CONSENT_CHANGE_EVENT = 'cookie-consent-change'

/** Fired on window to re-open the banner ("Gérer les cookies" footer link). */
export const CONSENT_OPEN_EVENT = 'cookie-consent-open'

export function getStoredConsent(): ConsentValue | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie
    .split('; ')
    .find((c) => c.startsWith(`${CONSENT_COOKIE_NAME}=`))
  const value = match?.split('=')[1]
  return value === 'granted' || value === 'denied' ? value : null
}

export function setStoredConsent(value: ConsentValue): void {
  document.cookie = `${CONSENT_COOKIE_NAME}=${value}; max-age=${CONSENT_MAX_AGE_SECONDS}; path=/; samesite=lax`
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: value }))
}
