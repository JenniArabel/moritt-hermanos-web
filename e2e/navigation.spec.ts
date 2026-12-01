import { expect, test } from '@playwright/test'

test.describe('Home', () => {
  test('carga, muestra el hero y los links de navegación funcionan', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('link', { name: 'Inicio' }).first()).toHaveAttribute('href', '/')

    await page.getByRole('link', { name: 'Nosotros' }).first().click()
    await expect(page).toHaveURL(/\/nosotros$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Nosotros' })).toBeVisible()

    await page.getByRole('link', { name: 'Contáctanos' }).first().click()
    await expect(page).toHaveURL(/\/contacto$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Contacto' })).toBeVisible()
  })
})

test.describe('Soluciones', () => {
  test('listado -> detalle de solución -> CTA de contacto', async ({ page }) => {
    await page.goto('/soluciones')

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    await page.getByRole('button', { name: 'Obras Civiles y Estructurales' }).first().click()
    await expect(page.getByRole('heading', { level: 3, name: 'Obras Civiles y Estructurales' })).toBeVisible()
    await page.getByRole('link', { name: 'Ver más' }).click()
    await expect(page).toHaveURL(/\/soluciones\/obras-civiles-y-estructurales$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Obras Civiles y Estructurales' })).toBeVisible()

    await page.getByRole('link', { name: 'Contáctanos' }).first().click()
    await expect(page).toHaveURL(/\/contacto$/)
  })
})

test.describe('404', () => {
  test('muestra la página de error para una ruta inexistente', async ({ page }) => {
    await page.goto('/esta-ruta-no-existe')

    await expect(page.getByText('Error 404')).toBeVisible()
    await page.getByRole('link', { name: 'Volver al inicio' }).click()
    await expect(page).toHaveURL('/')
  })
})
