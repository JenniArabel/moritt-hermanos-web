const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY

let scriptPromise: Promise<void> | null = null

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void
      execute: (siteKey: string, options: { action: string }) => Promise<string>
    }
  }
}

function loadScript(): Promise<void> {
  if (typeof window === 'undefined' || !SITE_KEY) {
    return Promise.reject(new Error('reCAPTCHA no configurado'))
  }
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-recaptcha]')
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('No se pudo cargar reCAPTCHA')))
      return
    }

    const script = document.createElement('script')
    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}&hl=es`
    script.dataset.recaptcha = 'true'
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => {
      scriptPromise = null
      reject(new Error('No se pudo cargar reCAPTCHA'))
    }
    document.head.appendChild(script)
  })
  return scriptPromise
}

export function preloadRecaptcha(): void {
  if (typeof window === 'undefined' || !SITE_KEY) return
  loadScript().catch(() => {})
}

export function unloadRecaptcha(): void {
  if (typeof window === 'undefined') return

  document.querySelectorAll('script[data-recaptcha]').forEach((el) => el.remove())
  document.querySelectorAll('.grecaptcha-badge').forEach((el) => el.remove())
  delete window.grecaptcha
  scriptPromise = null
}

export async function getRecaptchaToken(action = 'submit'): Promise<string> {
  if (typeof window === 'undefined' || !SITE_KEY) {
    throw new Error('reCAPTCHA no configurado')
  }
  await loadScript()
  const grecaptcha = window.grecaptcha
  if (!grecaptcha) {
    throw new Error('No se pudo cargar reCAPTCHA')
  }

  return new Promise((resolve, reject) => {
    grecaptcha.ready(() => {
      grecaptcha
        .execute(SITE_KEY, { action })
        .then(resolve)
        .catch(reject)
    })
  })
}