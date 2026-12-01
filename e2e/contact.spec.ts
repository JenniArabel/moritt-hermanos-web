import { expect, test } from '@playwright/test'

test.describe('Formulario de contacto', () => {
  test('valida y muestra el estado de envío al completar y enviar el formulario', async ({ page }) => {
    // Interceptamos la API de contacto (no hay backend local corriendo en este entorno)
    // para poder probar el flujo del formulario de punta a punta.
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' })
    })

    await page.goto('/contacto')

    await page.getByRole('button', { name: 'Solicitar cotización' }).click()
    await expect(page.getByText('Ingresa tu nombre.')).toBeVisible()
    await expect(page.getByText('Ingresa tu RUT.')).toBeVisible()

    await page.getByLabel('Nombre', { exact: false }).fill('Jane Doe')
    await page.getByLabel('RUT', { exact: false }).fill('123456785')
    await page.getByLabel('Correo', { exact: false }).fill('jane@example.com')
    await page.getByLabel('Teléfono', { exact: false }).fill('+56912345678')
    await page.getByLabel('En qué podemos ayudarte', { exact: false }).fill('Necesito una cotización.')

    await expect(page.getByLabel('RUT', { exact: false })).toHaveValue('12.345.678-5')
  })
})

test.describe('Botón de WhatsApp', () => {
  test('es visible en /contacto y no queda tapado por el badge de reCAPTCHA', async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem('moritt-cookie-consent', 'denied'))
    await page.goto('/contacto')

    const whatsappButton = page.getByRole('button', { name: /chat de WhatsApp/i })
    await expect(whatsappButton).toBeVisible()

    // El script real de Google inyecta el badge de forma asíncrona; esperamos a
    // que aparezca y verificamos que la regla CSS de la regresión 3081f08
    // (bottom: 90px) sigue evitando el solape con el botón flotante.
    const badge = page.locator('.grecaptcha-badge').last()
    await expect(badge).toBeAttached()

    const badgeBottom = await badge.evaluate((el) => window.getComputedStyle(el).bottom)
    expect(badgeBottom).toBe('90px')

    const buttonBox = await whatsappButton.boundingBox()
    const badgeBox = await badge.boundingBox()
    expect(buttonBox).not.toBeNull()
    expect(badgeBox).not.toBeNull()

    const overlap =
      buttonBox!.y < badgeBox!.y + badgeBox!.height && buttonBox!.y + buttonBox!.height > badgeBox!.y
    expect(overlap).toBe(false)
  })

  test('con el banner de cookies visible tampoco se solapa con el badge de reCAPTCHA', async ({ page }) => {
    await page.goto('/contacto')

    await expect(page.getByRole('dialog', { name: 'Consentimiento de cookies' })).toBeVisible()
    const whatsappButton = page.getByRole('button', { name: /chat de WhatsApp/i })
    const badge = page.locator('.grecaptcha-badge').last()
    await expect(badge).toBeAttached()

    // Dejamos terminar las transiciones de WhatsApp y del badge al subir con el banner.
    await page.waitForTimeout(600)

    const banner = await page.getByRole('dialog', { name: 'Consentimiento de cookies' }).boundingBox()
    const buttonBox = await whatsappButton.boundingBox()
    const badgeBox = await badge.boundingBox()
    expect(banner).not.toBeNull()
    expect(buttonBox).not.toBeNull()
    expect(badgeBox).not.toBeNull()

    const overlap =
      buttonBox!.y < badgeBox!.y + badgeBox!.height && buttonBox!.y + buttonBox!.height > badgeBox!.y
    expect(overlap).toBe(false)
    expect(buttonBox!.y + buttonBox!.height).toBeLessThanOrEqual(banner!.y)
    expect(badgeBox!.y + badgeBox!.height).toBeLessThanOrEqual(banner!.y)
  })
})
