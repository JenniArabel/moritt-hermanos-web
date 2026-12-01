import { beforeEach, describe, expect, it, vi } from 'vitest'
import { applyConsent, getStoredConsent, resetConsent, CONSENT_RESET_EVENT } from '../consent'

describe('consent', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.dataLayer = []
    delete window.gtag
  })

  describe('getStoredConsent', () => {
    it('returns null when nothing is stored', () => {
      expect(getStoredConsent()).toBeNull()
    })

    it('returns the stored choice', () => {
      window.localStorage.setItem('moritt-cookie-consent', 'granted')
      expect(getStoredConsent()).toBe('granted')
    })

    it('returns null for an unrecognized stored value', () => {
      window.localStorage.setItem('moritt-cookie-consent', 'garbage')
      expect(getStoredConsent()).toBeNull()
    })
  })

  describe('applyConsent', () => {
    it('persists the choice to localStorage', () => {
      applyConsent('granted')
      expect(getStoredConsent()).toBe('granted')
    })

    it('pushes a gtag consent update onto dataLayer', () => {
      applyConsent('denied')

      expect(window.dataLayer).toEqual([
        ['consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' }],
      ])
    })

    it('reuses an existing window.gtag instead of overwriting it', () => {
      const calls: unknown[][] = []
      window.gtag = (...args: unknown[]) => calls.push(args)

      applyConsent('granted')

      expect(calls).toEqual([
        ['consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' }],
      ])
      expect(window.dataLayer).toEqual([])
    })
  })

  describe('resetConsent', () => {
    it('clears the stored choice and dispatches the reset event', () => {
      applyConsent('granted')

      const handler = vi.fn()
      window.addEventListener(CONSENT_RESET_EVENT, handler)

      resetConsent()

      expect(getStoredConsent()).toBeNull()
      expect(handler).toHaveBeenCalledTimes(1)
    })
  })
})
