const STORAGE_KEY = 'moritt-cookie-consent'
export const CONSENT_RESET_EVENT = 'cookie-consent:reset'
export const COOKIE_BANNER_VISIBILITY_EVENT = 'cookie-consent:banner-visibility'

export interface CookieBannerVisibilityDetail {
  visible: boolean
  height: number
}

export type ConsentChoice = 'granted' | 'denied'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export function applyConsent(choice: ConsentChoice): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(STORAGE_KEY, choice)
  } catch {
    // Storage unavailable (private mode, blocked cookies) — the choice still applies for this page.
  }

  const dataLayer = (window.dataLayer = window.dataLayer || [])
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      dataLayer.push(args)
    }

  window.gtag('consent', 'update', {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  })
}

export function resetConsent(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing to clear if storage is unavailable.
  }
  window.dispatchEvent(new Event(CONSENT_RESET_EVENT))
}
