import { Helmet } from 'react-helmet-async'
import { siteInfo } from '../content/site'
import { faq } from '../content/faq'

export function FaqSchema() {
  const url = `${siteInfo.url}/preguntas-frecuentes`

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: siteInfo.url },
      { '@type': 'ListItem', position: 2, name: 'Preguntas Frecuentes', item: url },
    ],
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    </Helmet>
  )
}
