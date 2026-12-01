import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { PageHero } from '../components/PageHero'
import { Container } from '../components/Container'
import { FadeIn } from '../components/FadeIn'
import { Seo } from '../components/Seo'
import { PhoneIcon } from '../components/PhoneIcon'
import { LocationIcon } from '../components/LocationIcon'
import { siteInfo } from '../content/site'
import { getRecaptchaToken, preloadRecaptcha, unloadRecaptcha } from '../lib/recaptcha'
import { pushDataLayerEvent } from '../lib/analytics'

export type FormState = {
  name: string
  rut: string
  email: string
  phone: string
  company: string
  message: string
}

const initialState: FormState = { name: '', rut: '', email: '', phone: '', company: '', message: '' }

export function formatRut(value: string) {
  const clean = value.replace(/[^0-9kK]/g, '').toUpperCase()
  if (!clean) return ''

  const body = clean.slice(0, -1)
  const dv = clean.slice(-1)
  const bodyWithDots = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.')

  return body ? `${bodyWithDots}-${dv}` : dv
}

export function isValidRut(value: string) {
  const clean = value.replace(/[^0-9kK]/g, '').toUpperCase()
  if (clean.length < 2) return false

  const body = clean.slice(0, -1)
  const dv = clean.slice(-1)

  let sum = 0
  let multiplier = 2
  for (let i = body.length - 1; i >= 0; i--) {
    sum += Number(body[i]) * multiplier
    multiplier = multiplier === 7 ? 2 : multiplier + 1
  }

  const expectedDv = 11 - (sum % 11)
  const expected = expectedDv === 11 ? '0' : expectedDv === 10 ? 'K' : String(expectedDv)

  return dv === expected
}

export function validate(values: FormState) {
  const next: Partial<Record<keyof FormState, string>> = {}
  if (!values.name.trim()) next.name = 'Ingresa tu nombre.'
  if (!values.rut.trim()) {
    next.rut = 'Ingresa tu RUT.'
  } else if (!isValidRut(values.rut)) {
    next.rut = 'Ingresa un RUT válido.'
  }

  if (!values.email.trim()) {
    next.email = 'Ingresa tu correo.'
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    next.email = 'Ingresa un correo válido.'
  }
  if (!values.phone.trim()) next.phone = 'Ingresa tu teléfono.'

  if (!values.message.trim()) next.message = 'Cuéntanos brevemente qué necesitas.'
  return next
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')

  useEffect(() => {
    preloadRecaptcha()
    return () => unloadRecaptcha()
  }, [])

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSendError('')
    setSubmitted(false)
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSending(true)
    try {
      const recaptchaToken = await getRecaptchaToken('contact_form')

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, recaptcha_token: recaptchaToken }),
      })

      if (!response.ok) throw new Error('submission_failed')

      setSubmitted(true)
      setForm(initialState)
      pushDataLayerEvent('form_submit', { form_name: 'contact_form', result: 'success' })
      pushDataLayerEvent('generate_lead')
    } catch {
      setSendError('No pudimos enviar tu solicitud. Inténtalo de nuevo.')
      pushDataLayerEvent('form_submit', { form_name: 'contact_form', result: 'error' })
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <Seo
        title="Contacto"
        description="¿Listo para iniciar tu proyecto? Contáctanos y recibe una propuesta personalizada sin compromiso de Moritt Hermanos."
        path="/contacto"
      />
      <PageHero title="Contacto" />

      <section className="py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <FadeIn direction="left" className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-brand-navy">Información de contacto</h2>
              <p className="mt-3 text-sm text-slate-500">
                ¿Listo para iniciar tu proyecto? Contáctanos y recibe una propuesta personalizada sin
                compromiso.
              </p>

              <dl className="mt-8 space-y-10">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-brand-gray-dark">Correo</dt>
                  <dd className="mt-1 text-sm text-slate-700">{siteInfo.email}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-brand-gray-dark">Teléfono</dt>
                  {siteInfo.phones.map((item) => (
                    <dd key={item.phone} className="mt-2 flex items-center gap-2.5 text-sm text-slate-700">
                      <PhoneIcon type={item.type} className="h-5 w-5 shrink-0 text-brand-navy" />
                      {item.phone}
                    </dd>
                  ))}
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-brand-gray-dark">Direcciones</dt>
                  {siteInfo.addresses.map((item) => (
                    <dd key={item.address} className="mt-2 flex gap-3 text-sm text-slate-700">
                      <LocationIcon type={item.icon} className="h-5 w-5 shrink-0 text-brand-navy mt-0.5" />
                      <div>
                        {item.name && <span className="block font-semibold text-brand-navy">{item.name}</span>}
                        {item.address}
                      </div>
                    </dd>
                  ))}
                </div>
              </dl>

              <a
                href={siteInfo.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => pushDataLayerEvent('whatsapp_click', { placement: 'contact_page' })}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-[#E68900]"
              >
                Chatear por WhatsApp
              </a>
            </FadeIn>

            <FadeIn direction="right" delay={0.1} className="lg:col-span-3">
              <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-brand-navy">Diseñemos juntos tu solución</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Completa este formulario para que nuestro equipo técnico pueda preparar una propuesta
                  personalizada.
                </p>

                {submitted && (
                  <div className="mt-6 rounded-xl bg-brand-gray/10 px-4 py-3 text-sm text-brand-navy">
                    ¡Gracias! Recibimos tu solicitud, pronto te contactaremos.
                  </div>
                )}

                {sendError && (
                  <div className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{sendError}</div>
                )}

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Nombre" error={errors.name} required>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Ingresa tu nombre completo"
                      className={inputClass(!!errors.name)}
                    />
                  </Field>
                  <Field label="RUT" error={errors.rut} required>
                    <input
                      type="text"
                      name="rut"
                      value={form.rut}
                      onChange={(e) => handleChange('rut', formatRut(e.target.value))}
                      placeholder="12.345.678-9"
                      maxLength={12}
                      className={inputClass(!!errors.rut)}
                    />
                  </Field>
                  <Field label="Correo" error={errors.email} required>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="Ingresa tu correo electrónico"
                      className={inputClass(!!errors.email)}
                    />
                  </Field>
                  <Field label="Teléfono" error={errors.phone} required>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+56 9 1234 5678"
                      className={inputClass(!!errors.phone)}
                    />
                  </Field>
                  <Field label="Empresa">
                    <input
                      type="text"
                      name="company"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="Nombre de tu empresa"
                      className={inputClass(false)}
                    />
                  </Field>
                </div>

                <div className="mt-5">
                  <Field label="¿En qué podemos ayudarte?" error={errors.message} required>
                    <textarea
                      rows={5}
                      name="message"
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Cuéntanos sobre tu proyecto y qué solución estás buscando…"
                      className={inputClass(!!errors.message)}
                    />
                  </Field>
                </div>

                <small className="mt-4 block text-xs text-slate-500">* Campos obligatorios</small>
                <p className="mt-2 text-xs text-slate-500">
                  Usaremos tus datos solo para responder tu solicitud y enviarte una cotización. Este sitio está
                  protegido por reCAPTCHA y se aplican la{' '}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline">
                    Política de Privacidad
                  </a>{' '}
                  y los{' '}
                  <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline">
                    Términos del Servicio
                  </a>{' '}
                  de Google.
                </p>

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-6 w-full rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-[#E68900] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {sending ? 'Enviando…' : 'Solicitar cotización'}
                </button>
              </form>
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  )
}

function inputClass(hasError: boolean) {
  return `mt-1.5 w-full rounded-lg border px-4 py-2.5 text-sm text-brand-navy outline-none transition-colors focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20 ${
    hasError ? 'border-red-400' : 'border-slate-200'
  }`
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      {required && <span className="text-red-600"> *</span>}
      {children}
      {error && <span className="mt-1 block text-xs font-normal text-red-600">{error}</span>}
    </label>
  )
}
