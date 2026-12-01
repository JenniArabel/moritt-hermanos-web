import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { describe, expect, it } from 'vitest'
import { FaqPage } from '../Faq'
import { faq } from '../../content/faq'

describe('FaqPage', () => {
  it('muestra el título, todas las preguntas y define el title', async () => {
    render(
      <HelmetProvider>
        <MemoryRouter>
          <FaqPage />
        </MemoryRouter>
      </HelmetProvider>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Preguntas Frecuentes' })).toBeInTheDocument()
    for (const item of faq.items) {
      expect(screen.getByRole('button', { name: item.question })).toBeInTheDocument()
    }
    await waitFor(() => expect(document.title).toContain('Preguntas Frecuentes'))
  })
})
