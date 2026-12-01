import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FaqAccordion } from '../FaqAccordion'

const items = [
  { question: 'Pregunta uno', answer: 'Respuesta uno' },
  { question: 'Pregunta dos', answer: 'Respuesta dos' },
]

describe('FaqAccordion', () => {
  it('renderiza todas las preguntas y deja abierta solo la primera', () => {
    render(<FaqAccordion items={items} />)

    expect(screen.getByRole('button', { name: 'Pregunta uno' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Pregunta dos' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Respuesta uno')).toBeInTheDocument()
    expect(screen.queryByText('Respuesta dos')).not.toBeInTheDocument()
  })

  it('al abrir otra pregunta se cierra la anterior', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion items={items} />)

    await user.click(screen.getByRole('button', { name: 'Pregunta dos' }))

    expect(screen.getByRole('button', { name: 'Pregunta dos' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Pregunta uno' })).toHaveAttribute('aria-expanded', 'false')
    expect(await screen.findByText('Respuesta dos')).toBeInTheDocument()
  })

  it('al hacer click en la pregunta abierta la cierra', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion items={items} />)

    await user.click(screen.getByRole('button', { name: 'Pregunta uno' }))

    expect(screen.getByRole('button', { name: 'Pregunta uno' })).toHaveAttribute('aria-expanded', 'false')
  })
})
