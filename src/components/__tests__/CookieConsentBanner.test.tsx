import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen, waitFor, waitForElementToBeRemoved } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CookieConsentBanner } from '../CookieConsentBanner'
import { getStoredConsent, CONSENT_RESET_EVENT } from '../../lib/consent'

describe('CookieConsentBanner', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.dataLayer = []
    delete window.gtag
  })

  it('shows the banner when no consent choice is stored yet', () => {
    render(<CookieConsentBanner />)
    expect(screen.getByRole('dialog', { name: 'Consentimiento de cookies' })).toBeInTheDocument()
  })

  it('does not show the banner when a choice was already stored', () => {
    window.localStorage.setItem('moritt-cookie-consent', 'granted')
    render(<CookieConsentBanner />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('re-applies a previously stored choice to gtag on mount', () => {
    window.localStorage.setItem('moritt-cookie-consent', 'denied')
    render(<CookieConsentBanner />)

    expect(window.dataLayer).toEqual([
      ['consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' }],
    ])
  })

  it('accepting all stores granted consent and hides the banner', async () => {
    const user = userEvent.setup()
    render(<CookieConsentBanner />)
    const dialog = screen.getByRole('dialog')

    await user.click(screen.getByRole('button', { name: 'Aceptar' }))

    expect(getStoredConsent()).toBe('granted')
    await waitForElementToBeRemoved(dialog)
  })

  it('rejecting stores denied consent and hides the banner', async () => {
    const user = userEvent.setup()
    render(<CookieConsentBanner />)
    const dialog = screen.getByRole('dialog')

    await user.click(screen.getByRole('button', { name: 'Rechazar' }))

    expect(getStoredConsent()).toBe('denied')
    await waitForElementToBeRemoved(dialog)
  })

  it('auto-dismisses after a few seconds without recording a choice', async () => {
    // Solo setTimeout: si se falsea requestAnimationFrame, la animación de salida de framer-motion no termina.
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    render(<CookieConsentBanner />)
    const dialog = screen.getByRole('dialog')

    act(() => {
      vi.advanceTimersByTime(8000)
    })
    vi.useRealTimers()

    await waitForElementToBeRemoved(dialog, { timeout: 3000 })
    expect(getStoredConsent()).toBeNull()
  })

  it('does not auto-dismiss a banner reopened from the footer', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    window.localStorage.setItem('moritt-cookie-consent', 'granted')
    render(<CookieConsentBanner />)

    act(() => {
      window.dispatchEvent(new Event(CONSENT_RESET_EVENT))
      vi.advanceTimersByTime(8000)
    })

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    vi.useRealTimers()
  })

  it('reopens when the reset event fires', async () => {
    window.localStorage.setItem('moritt-cookie-consent', 'granted')
    render(<CookieConsentBanner />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    act(() => {
      window.dispatchEvent(new Event(CONSENT_RESET_EVENT))
    })

    await waitFor(() => {
      expect(screen.getByRole('dialog', { name: 'Consentimiento de cookies' })).toBeInTheDocument()
    })
  })
})
