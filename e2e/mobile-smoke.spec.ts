import { devices, expect, test } from '@playwright/test'

test.use({ ...devices['Pixel 7'] })

const pages: { path: string; heading: string }[] = [
  { path: '/', heading: 'Moritt Hermanos' },
  { path: '/soluciones', heading: '' },
  { path: '/nosotros', heading: 'Nosotros' },
  { path: '/proyectos', heading: '' },
  { path: '/contacto', heading: 'Contacto' },
]

test.describe('Smoke mobile', () => {
  for (const { path } of pages) {
    test(`${path} carga sin errores de consola y sin scroll horizontal`, async ({ page }) => {
      const consoleErrors: string[] = []
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text())
      })
      page.on('pageerror', (err) => consoleErrors.push(err.message))

      await page.goto(path)
      await page.waitForLoadState('networkidle')

      const hasHorizontalScroll = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      )
      expect(hasHorizontalScroll).toBe(false)

      const criticalErrors = consoleErrors.filter(
        (e) => !e.includes('recaptcha') && !e.toLowerCase().includes('reCAPTCHA'.toLowerCase()),
      )
      expect(criticalErrors).toEqual([])
    })
  }

  test('el menú móvil del Navbar abre y muestra los links', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Abrir menú' }).click()
    await expect(page.getByRole('link', { name: 'Soluciones' }).first()).toBeVisible()
  })
})
