import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { describe, expect, it } from 'vitest'
import { SolutionDetailPage } from '../SolutionDetail'
import { solutions } from '../../content/solutions'

function renderAtSlug(slug: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/soluciones/${slug}`]}>
        <Routes>
          <Route path="/soluciones/:slug" element={<SolutionDetailPage />} />
          <Route path="/soluciones" element={<div>Listado de soluciones</div>} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  )
}

describe('SolutionDetailPage', () => {
  it('renderiza el título y las características de la solución cuando el slug existe', () => {
    const solution = solutions[0]
    renderAtSlug(solution.slug)

    expect(screen.getAllByText(solution.title).length).toBeGreaterThan(0)
    expect(screen.getAllByText(solution.characteristics[0].title).length).toBeGreaterThan(0)
  })

  it('redirige a /soluciones cuando el slug no existe', () => {
    renderAtSlug('solucion-que-no-existe')

    expect(screen.getByText('Listado de soluciones')).toBeInTheDocument()
  })
})
