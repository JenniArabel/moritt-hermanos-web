import { Helmet } from 'react-helmet-async'
import { siteInfo } from '../content/site'
import type { Solution } from '../content/solutions'

const SITE_URL = siteInfo.url

export function SolutionSchema({ solution }: { solution: Solution }) {
  const url = `${SITE_URL}/soluciones/${solution.slug}`
  const image = `${SITE_URL}${solution.wideImage}`

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: solution.title,
    description: solution.summary,
    url,
    image,
    serviceType: solution.title,
    areaServed: 'Chile',
    provider: {
      '@type': 'GeneralContractor',
      name: siteInfo.name,
      url: SITE_URL,
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Soluciones', item: `${SITE_URL}/soluciones` },
      { '@type': 'ListItem', position: 3, name: solution.title, item: url },
    ],
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    </Helmet>
  )
}
