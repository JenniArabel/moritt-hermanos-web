import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { CharacteristicsShowcase } from '../CharacteristicsShowcase'

const items = [
  { title: 'Naves industriales', description: 'Descripción de naves.' },
  { title: 'Estructuras de hormigón', description: 'Descripción de estructuras.' },
  { title: 'Fundaciones especiales', description: 'Descripción de fundaciones.' },
]
const images = ['/a.webp', '/b.webp', '/c.webp']

function renderShowcase(imgs = images) {
  return render(<CharacteristicsShowcase title="Características" items={items} images={imgs} imageAlt="Solución" />)
}

describe('CharacteristicsShowcase', () => {
  it('no lanza error al montarse', () => {
    expect(() => renderShowcase()).not.toThrow()
  })

  it('muestra todas las características como lista no clickeable', () => {
    renderShowcase()
    expect(screen.getAllByRole('listitem')).toHaveLength(items.length)
    expect(screen.getByText((_, el) => el?.textContent === '. Descripción de naves.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Estructuras de hormigón' })).not.toBeInTheDocument()
  })

  it('navega entre imágenes con el botón "Imagen siguiente"', async () => {
    const user = userEvent.setup()
    renderShowcase()

    expect(screen.getByRole('img')).toHaveAttribute('src', '/a.webp')
    await user.click(screen.getByRole('button', { name: 'Imagen siguiente' }))

    await waitFor(() => expect(screen.getByRole('img')).toHaveAttribute('src', '/b.webp'))
  })

  it('no muestra controles de carrusel con una sola imagen', () => {
    renderShowcase(['/a.webp'])
    expect(screen.queryByRole('button', { name: 'Imagen siguiente' })).not.toBeInTheDocument()
  })
})
