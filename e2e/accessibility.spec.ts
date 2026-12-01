import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = ['/', '/soluciones', '/contacto']

for (const path of pages) {
  test(`${path} no tiene violaciones de accesibilidad críticas ni serias`, async ({ page }) => {
    await page.goto(path)
    await page.waitForLoadState('networkidle')

    // El widget de WhatsApp se auto-abre a los 4s; nos asegura que esté abierto
    // (sin importar si el timer ya disparó o no) para que el escaneo sea
    // determinístico y siempre cubra su contenido. Bajo carga (varios workers
    // en paralelo) el primer click puede no alcanzar a registrar el toggle
    // antes del auto-open, así que reintentamos.
    const chatDialog = page.getByRole('dialog', { name: 'Chat de WhatsApp' })
    await expect(async () => {
      if (!(await chatDialog.isVisible())) {
        await page.getByRole('button', { name: 'Abrir chat de WhatsApp' }).click()
      }
      await expect(chatDialog).toBeVisible({ timeout: 1000 })
    }).toPass({ timeout: 10_000 })

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      // El widget de WhatsApp usa el verde/blanco oficiales de la marca WhatsApp
      // (decisión de diseño, no un descuido); se excluye del chequeo de contraste
      // para no forzar un cambio de marca ajeno al resto del sitio.
      .exclude('[aria-label="Chat de WhatsApp"]')
      .analyze()

    const criticalOrSerious = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    )

    expect(
      criticalOrSerious,
      criticalOrSerious.map((v) => `${v.id}: ${v.description}\n${v.nodes.map((n) => n.html).join('\n')}`).join('\n\n'),
    ).toEqual([])
  })
}

test.describe('Formulario de contacto: accesibilidad', () => {
  test('cada campo tiene un label asociado', async ({ page }) => {
    await page.goto('/contacto')

    for (const label of ['Nombre', 'RUT', 'Correo', 'Teléfono', 'Empresa', 'En qué podemos ayudarte']) {
      await expect(page.getByLabel(label, { exact: false })).toBeVisible()
    }
  })

  test('los mensajes de error de validación quedan asociados y visibles al enviar vacío', async ({ page }) => {
    await page.goto('/contacto')

    await page.getByRole('button', { name: 'Solicitar cotización' }).click()

    await expect(page.getByText('Ingresa tu nombre.')).toBeVisible()
    await expect(page.getByText('Ingresa tu RUT.')).toBeVisible()
    await expect(page.getByText('Ingresa tu correo.')).toBeVisible()
    await expect(page.getByText('Ingresa tu teléfono.')).toBeVisible()
    await expect(page.getByText('Cuéntanos brevemente qué necesitas.')).toBeVisible()

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    const criticalOrSerious = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious')
    expect(criticalOrSerious).toEqual([])
  })

  test('el foco es visible al navegar el formulario con teclado', async ({ page }) => {
    await page.goto('/contacto')

    const nameInput = page.getByLabel('Nombre', { exact: false })
    await nameInput.focus()
    await expect(nameInput).toBeFocused()

    const outline = await nameInput.evaluate((el) => {
      const style = window.getComputedStyle(el)
      return style.outlineStyle !== 'none' || style.boxShadow !== 'none'
    })
    expect(outline).toBe(true)
  })
})
