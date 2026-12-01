import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { SolutionTile } from '../SolutionTile'
import { solutions } from '../../content/solutions'

describe('SolutionTile', () => {
  it('renderiza el título y el link hacia el detalle de la solución', () => {
    const solution = solutions[0]
    render(
      <MemoryRouter>
        <SolutionTile solution={solution} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: solution.title })).toBeInTheDocument()
    expect(screen.getByRole('link')).toHaveAttribute('href', `/soluciones/${solution.slug}`)
  })

  it('renderiza una tile por cada solución sin duplicar slugs', () => {
    render(
      <MemoryRouter>
        {solutions.map((solution) => (
          <SolutionTile key={solution.slug} solution={solution} />
        ))}
      </MemoryRouter>,
    )

    const links = screen.getAllByRole('link')
    const hrefs = links.map((link) => link.getAttribute('href'))
    expect(hrefs).toHaveLength(solutions.length)
    expect(new Set(hrefs).size).toBe(solutions.length)
  })
})
