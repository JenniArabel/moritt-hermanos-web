import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  applyConsent,
  CONSENT_RESET_EVENT,
  COOKIE_BANNER_VISIBILITY_EVENT,
  getStoredConsent,
  type ConsentChoice,
} from '../lib/consent'
import { pushDataLayerEvent } from '../lib/analytics'

const AUTO_DISMISS_MS = 8000
const BANNER_HEIGHT_VAR = '--cookie-banner-height'

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false)
  const dismissTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!visible) {
      document.documentElement.style.removeProperty(BANNER_HEIGHT_VAR)
      window.dispatchEvent(
        new CustomEvent(COOKIE_BANNER_VISIBILITY_EVENT, { detail: { visible: false, height: 0 } }),
      )
      return
    }

    const el = bannerRef.current
    if (!el) return

    const notify = () => {
      document.documentElement.style.setProperty(BANNER_HEIGHT_VAR, `${el.offsetHeight}px`)
      window.dispatchEvent(
        new CustomEvent(COOKIE_BANNER_VISIBILITY_EVENT, {
          detail: { visible: true, height: el.offsetHeight },
        }),
      )
    }

    notify()
    const observer = new ResizeObserver(notify)
    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  useEffect(() => {
    const stored = getStoredConsent()
    if (stored) {
      applyConsent(stored)
    } else {
      setVisible(true)
      dismissTimer.current = setTimeout(() => setVisible(false), AUTO_DISMISS_MS)
    }

    function handleReset() {
      setVisible(true)
    }

    window.addEventListener(CONSENT_RESET_EVENT, handleReset)
    return () => {
      window.removeEventListener(CONSENT_RESET_EVENT, handleReset)
      clearTimeout(dismissTimer.current)
    }
  }, [])

  function choose(choice: ConsentChoice) {
    clearTimeout(dismissTimer.current)
    applyConsent(choice)
    pushDataLayerEvent('cookie_consent_update', { consent: choice })
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={bannerRef}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          role="dialog"
          aria-live="polite"
          aria-label="Consentimiento de cookies"
          className="fixed inset-x-0 bottom-0 z-[60] bg-brand-navy-dark text-white shadow-[0_-4px_20px_rgba(0,0,0,0.25)]"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-white/80 sm:max-w-2xl">
              En Moritt Hermanos cuidamos tu privacidad. Por eso, para mejorar tu experiencia de navegación, solicitamos tu consentimiento para utilizar cookies.
            </p>

            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => choose('denied')}
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Rechazar
              </button>

              <button
                type="button"
                onClick={() => choose('granted')}
                className="rounded-full bg-brand-accent px-5 py-2.5 text-sm font-semibold text-brand-navy-dark transition-colors hover:bg-brand-accent-dark"
              >
                Aceptar
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
