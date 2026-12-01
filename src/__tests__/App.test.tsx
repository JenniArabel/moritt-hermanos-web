import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { describe, expect, it } from 'vitest'
import App from '../App'

function renderApp(path = '/') {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </HelmetProvider>,
  )
}

describe('App (navegación)', () => {
  it('renderiza la Home en la ruta raíz', () => {
    renderApp('/')
    expect(screen.getAllByRole('link', { name: 'Inicio' })[0]).toHaveAttribute('href', '/')
  })

  it('navega a Nosotros al hacer click en el link del Navbar', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getAllByRole('link', { name: 'Nosotros' })[0])

    expect(await screen.findByRole('heading', { name: 'Nosotros' })).toBeInTheDocument()
  })

  it('navega a Contacto desde el link del Footer/Navbar', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getAllByRole('link', { name: 'Contáctanos' })[0])

    expect(await screen.findByRole('heading', { name: 'Contacto', level: 1 })).toBeInTheDocument()
  })

  it('muestra la página 404 para una ruta inexistente', () => {
    renderApp('/esta-ruta-no-existe')
    expect(screen.getByText('Error 404')).toBeInTheDocument()
  })
})
