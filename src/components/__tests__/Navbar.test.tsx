import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Navbar } from '../Navbar'
import { solutions } from '../../content/solutions'

function renderNavbar(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Navbar />
    </MemoryRouter>,
  )
}

describe('Navbar', () => {
  it('renderiza los links principales de navegación', () => {
    renderNavbar()
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: /Soluciones/ })).toHaveAttribute('href', '/soluciones')
    expect(screen.getByRole('link', { name: 'Nosotros' })).toHaveAttribute('href', '/nosotros')
  })

  it('marca como activo el link de la ruta actual', () => {
    renderNavbar('/nosotros')
    expect(screen.getByRole('link', { name: 'Nosotros' })).toHaveClass('text-white')
  })

  it('muestra al menos un link "Contáctanos" hacia /contacto', () => {
    renderNavbar()
    const contactLinks = screen.getAllByRole('link', { name: 'Contáctanos' })
    expect(contactLinks.length).toBeGreaterThan(0)
    contactLinks.forEach((link) => expect(link).toHaveAttribute('href', '/contacto'))
  })

  it('abre el menú móvil al hacer click en el botón de hamburguesa', async () => {
    const { default: userEvent } = await import('@testing-library/user-event')
    const user = userEvent.setup()
    renderNavbar()

    expect(screen.queryByRole('link', { name: solutions[0].title })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }))

    expect(screen.getAllByRole('link', { name: solutions[0].title }).length).toBeGreaterThan(0)
  })
})
