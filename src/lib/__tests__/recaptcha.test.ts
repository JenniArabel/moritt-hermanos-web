import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const SITE_KEY = 'test-site-key'

describe('recaptcha', () => {
  beforeEach(() => {
    vi.resetModules()
    document.head.innerHTML = ''
    delete window.grecaptcha
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe('sin VITE_RECAPTCHA_SITE_KEY configurada', () => {
    beforeEach(() => {
      vi.stubEnv('VITE_RECAPTCHA_SITE_KEY', '')
    })

    it('preloadRecaptcha no agrega el script', async () => {
      const { preloadRecaptcha } = await import('../recaptcha')
      preloadRecaptcha()
      expect(document.querySelector('script[data-recaptcha]')).toBeNull()
    })

    it('getRecaptchaToken rechaza con un error', async () => {
      const { getRecaptchaToken } = await import('../recaptcha')
      await expect(getRecaptchaToken()).rejects.toThrow('reCAPTCHA no configurado')
    })
  })

  describe('con VITE_RECAPTCHA_SITE_KEY configurada', () => {
    beforeEach(() => {
      vi.stubEnv('VITE_RECAPTCHA_SITE_KEY', SITE_KEY)
    })

    it('preloadRecaptcha inyecta el script de reCAPTCHA con el site key', async () => {
      const { preloadRecaptcha } = await import('../recaptcha')
      preloadRecaptcha()
      const script = document.querySelector<HTMLScriptElement>('script[data-recaptcha]')
      expect(script).not.toBeNull()
      expect(script?.src).toContain(SITE_KEY)
    })

    it('getRecaptchaToken resuelve con el token una vez cargado el script', async () => {
      const { getRecaptchaToken } = await import('../recaptcha')

      window.grecaptcha = {
        ready: (cb: () => void) => cb(),
        execute: vi.fn().mockResolvedValue('fake-token'),
      }

      const tokenPromise = getRecaptchaToken('contact_form')

      const script = document.querySelector<HTMLScriptElement>('script[data-recaptcha]')
      script?.dispatchEvent(new Event('load'))

      await expect(tokenPromise).resolves.toBe('fake-token')
      expect(window.grecaptcha.execute).toHaveBeenCalledWith(SITE_KEY, { action: 'contact_form' })
    })

    it('getRecaptchaToken rechaza si el script falla al cargar', async () => {
      const { getRecaptchaToken } = await import('../recaptcha')

      const tokenPromise = getRecaptchaToken()
      const script = document.querySelector<HTMLScriptElement>('script[data-recaptcha]')
      script?.dispatchEvent(new Event('error'))

      await expect(tokenPromise).rejects.toThrow('No se pudo cargar reCAPTCHA')
    })

    it('unloadRecaptcha elimina el script y el badge del DOM', async () => {
      const { preloadRecaptcha, unloadRecaptcha } = await import('../recaptcha')
      preloadRecaptcha()

      const badge = document.createElement('div')
      badge.className = 'grecaptcha-badge'
      document.body.appendChild(badge)
      window.grecaptcha = { ready: vi.fn(), execute: vi.fn() }

      unloadRecaptcha()

      expect(document.querySelector('script[data-recaptcha]')).toBeNull()
      expect(document.querySelector('.grecaptcha-badge')).toBeNull()
      expect(window.grecaptcha).toBeUndefined()
    })
  })
})
