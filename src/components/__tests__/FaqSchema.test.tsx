// @vitest-environment node
import { renderToString } from 'react-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import { describe, expect, it } from 'vitest'
import { FaqSchema } from '../FaqSchema'
import { faq } from '../../content/faq'
import { siteInfo } from '../../content/site'

// react-helmet-async no inserta <script> en el <head> bajo jsdom, por eso se
// inspecciona el HTML renderizado (igual que en el prerender).
function readSchemas() {
  const html = renderToString(
    <HelmetProvider>
      <FaqSchema />
    </HelmetProvider>,
  )
  const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  return matches.map((m) => JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#x27;/g, "'")))
}

describe('FaqSchema', () => {
  it('emite un FAQPage con una Question/Answer por cada item del contenido', () => {
    const schemas = readSchemas()
    expect(schemas).toHaveLength(2)
    const page = schemas.find((s) => s['@type'] === 'FAQPage')

    expect(page['@context']).toBe('https://schema.org')
    expect(page.mainEntity).toHaveLength(faq.items.length)
    expect(page.mainEntity[0]).toEqual({
      '@type': 'Question',
      name: faq.items[0].question,
      acceptedAnswer: { '@type': 'Answer', text: faq.items[0].answer },
    })
  })

  it('emite un BreadcrumbList Inicio > Preguntas Frecuentes con urls absolutas', () => {
    const breadcrumb = readSchemas().find((s) => s['@type'] === 'BreadcrumbList')

    expect(breadcrumb.itemListElement.map((i: { item: string }) => i.item)).toEqual([
      siteInfo.url,
      `${siteInfo.url}/preguntas-frecuentes`,
    ])
  })
})
