import { Helmet } from 'react-helmet-async'
import { siteInfo, socialLinks } from '../content/site'

const SITE_URL = 'https://moritthermanos.com'

export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: siteInfo.name,
    description: 'Construcción y soluciones industriales: obras civiles, frigoríficos industriales, aislamiento térmico, movimiento de tierras e impermeabilización con poliurea.',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    email: siteInfo.email,
    telephone: siteInfo.phones[0].phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteInfo.addresses[0].address,
      addressCountry: 'CL',
    },
    areaServed: ['Chile'],
    sameAs: socialLinks.filter((link) => link.name !== 'whatsapp').map((link) => link.href),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday'],
        opens: '08:00',
        closes: '14:00',
      },
    ],
    location: siteInfo.addresses.map((item) => ({
      '@type': 'Place',
      name: item.name ?? siteInfo.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: item.address,
        addressCountry: 'CL',
      },
    })),
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  )
}
