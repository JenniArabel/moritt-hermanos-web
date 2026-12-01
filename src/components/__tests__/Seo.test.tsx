import { render, waitFor } from '@testing-library/react'
import { HelmetProvider } from 'react-helmet-async'
import { describe, expect, it } from 'vitest'
import { Seo } from '../Seo'
import { siteInfo } from '../../content/site'

function renderSeo(props: Parameters<typeof Seo>[0]) {
  return render(
    <HelmetProvider>
      <Seo {...props} />
    </HelmetProvider>,
  )
}

function meta(name: string, attr: 'name' | 'property' = 'name') {
  return document.head.querySelector(`meta[${attr}="${name}"]`)
}

describe('Seo', () => {
  it('genera el title con el nombre del sitio y la canonical url a partir del path', async () => {
    renderSeo({ title: 'Contacto', description: 'Descripción de contacto', path: '/contacto' })

    await waitFor(() => expect(document.title).toBe(`Contacto | ${siteInfo.name}`))
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${siteInfo.url}/contacto`,
    )
  })

  it('incluye la meta description y las etiquetas og:*', async () => {
    renderSeo({ title: 'Inicio', description: 'Bienvenido', path: '/' })

    await waitFor(() => expect(meta('description')).toHaveAttribute('content', 'Bienvenido'))
    expect(meta('og:title', 'property')).toHaveAttribute('content', `Inicio | ${siteInfo.name}`)
  })

  it('agrega noindex cuando se solicita', async () => {
    renderSeo({ title: 'Privada', description: 'No indexar', path: '/privada', noindex: true })

    await waitFor(() => expect(meta('robots')).toHaveAttribute('content', 'noindex, nofollow'))
  })

  it('no agrega la etiqueta robots cuando noindex no fue solicitado', async () => {
    renderSeo({ title: 'Pública', description: 'Todo bien', path: '/publica' })

    await waitFor(() => expect(document.title).toBe(`Pública | ${siteInfo.name}`))
    expect(meta('robots')).toBeNull()
  })
})
