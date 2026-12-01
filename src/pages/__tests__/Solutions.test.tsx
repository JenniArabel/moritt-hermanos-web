import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { describe, expect, it } from 'vitest'
import { SolutionsPage } from '../Solutions'
import { solutions } from '../../content/solutions'

describe('SolutionsPage', () => {
  it('muestra el título de la página y la primera solución, y define el title', async () => {
    render(
      <HelmetProvider>
        <MemoryRouter>
          <SolutionsPage />
        </MemoryRouter>
      </HelmetProvider>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Nuestras Soluciones' })).toBeInTheDocument()
    expect(screen.getAllByText(solutions[0].title).length).toBeGreaterThan(0)
    await waitFor(() => expect(document.title).toContain('Soluciones'))
  })
})
