import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { HelmetProvider } from 'react-helmet-async'

const getRecaptchaToken = vi.fn().mockResolvedValue('fake-recaptcha-token')

vi.mock('../../lib/recaptcha', () => ({
  preloadRecaptcha: vi.fn(),
  unloadRecaptcha: vi.fn(),
  getRecaptchaToken: (...args: unknown[]) => getRecaptchaToken(...args),
}))

const { ContactPage } = await import('../Contact')

function renderContactPage() {
  return render(
    <HelmetProvider>
      <ContactPage />
    </HelmetProvider>,
  )
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/Nombre/), 'Jane Doe')
  await user.type(screen.getByLabelText(/RUT/), '123456785')
  await user.type(screen.getByLabelText(/Correo/), 'jane@example.com')
  await user.type(screen.getByLabelText(/Teléfono/), '+56912345678')
  await user.type(screen.getByLabelText(/En qué podemos ayudarte/), 'Necesito una cotización.')
}

describe('ContactPage (integración)', () => {
  beforeEach(() => {
    getRecaptchaToken.mockClear()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('envío exitoso: muestra mensaje de éxito y limpia el formulario', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)

    const user = userEvent.setup()
    renderContactPage()

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Solicitar cotización' }))

    await waitFor(() => expect(screen.getByText(/Recibimos tu solicitud/)).toBeInTheDocument(), {
      timeout: 10_000,
    })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [, options] = fetchMock.mock.calls[0]
    const body = JSON.parse(options.body)
    expect(body).toMatchObject({ name: 'Jane Doe', recaptcha_token: 'fake-recaptcha-token' })

    expect(screen.getByLabelText(/Nombre/)).toHaveValue('')
  }, 15_000)

  it('error de red: muestra el mensaje de error y no limpia lo escrito', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))

    const user = userEvent.setup()
    renderContactPage()

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Solicitar cotización' }))

    await waitFor(
      () => expect(screen.getByText('No pudimos enviar tu solicitud. Inténtalo de nuevo.')).toBeInTheDocument(),
      { timeout: 10_000 },
    )

    expect(screen.getByLabelText(/Nombre/)).toHaveValue('Jane Doe')
    expect(screen.queryByText(/Recibimos tu solicitud/)).not.toBeInTheDocument()
  }, 15_000)

  it('valida campos requeridos y RUT/correo inválidos, bloqueando el envío', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const user = userEvent.setup()
    renderContactPage()

    await user.click(screen.getByRole('button', { name: 'Solicitar cotización' }))

    expect(await screen.findByText('Ingresa tu nombre.')).toBeInTheDocument()
    expect(screen.getByText('Ingresa tu RUT.')).toBeInTheDocument()
    expect(screen.getByText('Ingresa tu correo.')).toBeInTheDocument()
    expect(screen.getByText('Ingresa tu teléfono.')).toBeInTheDocument()
    expect(screen.getByText('Cuéntanos brevemente qué necesitas.')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()

    await user.type(screen.getByLabelText(/RUT/), '123456780')
    await user.type(screen.getByLabelText(/Correo/), 'no-es-un-correo')
    await user.click(screen.getByRole('button', { name: 'Solicitar cotización' }))

    expect(await screen.findByText('Ingresa un RUT válido.')).toBeInTheDocument()
    expect(screen.getByText('Ingresa un correo válido.')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
