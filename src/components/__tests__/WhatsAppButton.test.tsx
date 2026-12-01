import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { WhatsAppButton } from '../WhatsAppButton'
import { siteInfo } from '../../content/site'

describe('WhatsAppButton', () => {
  it('el chat está cerrado por defecto y el botón de toggle es accesible', () => {
    render(<WhatsAppButton />)
    expect(screen.getByRole('button', { name: 'Abrir chat de WhatsApp' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog', { name: 'Chat de WhatsApp' })).not.toBeInTheDocument()
  })

  it('abre el chat y muestra el link hacia siteInfo.whatsappUrl al hacer click', async () => {
    const user = userEvent.setup()
    render(<WhatsAppButton />)

    await user.click(screen.getByRole('button', { name: 'Abrir chat de WhatsApp' }))

    const dialog = screen.getByRole('dialog', { name: 'Chat de WhatsApp' })
    expect(dialog).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Iniciar conversación' })).toHaveAttribute('href', siteInfo.whatsappUrl)
  })

  it('cierra el chat al hacer click en el botón de cerrar', async () => {
    const user = userEvent.setup()
    render(<WhatsAppButton />)

    await user.click(screen.getByRole('button', { name: 'Abrir chat de WhatsApp' }))
    await user.click(screen.getByRole('button', { name: 'Cerrar chat' }))

    expect(screen.queryByRole('dialog', { name: 'Chat de WhatsApp' })).not.toBeInTheDocument()
  })

  it('se abre automáticamente después del delay configurado', () => {
    vi.useFakeTimers()
    render(<WhatsAppButton />)

    expect(screen.queryByRole('dialog', { name: 'Chat de WhatsApp' })).not.toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(screen.getByRole('dialog', { name: 'Chat de WhatsApp' })).toBeInTheDocument()

    vi.useRealTimers()
  })
})
