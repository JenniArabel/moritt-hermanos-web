export const siteInfo = {
  name: 'Moritt Hermanos',
  url: 'https://moritthermanos.com',
  tagline: 'Construcción y soluciones industriales',
  email: 'ventas@moritthermanos.com',
  phones: [
    { type: 'whatsapp', phone: '+56 9 8908 1167' },
    { type: 'mobile', phone: '+56 222 153 604' },
  ] as { type: 'mobile' | 'office' | 'whatsapp'; phone: string }[],
  addresses: [
    { name: 'Oficinas Comerciales', address: 'Guardia Vieja 202 Of. 404, Providencia', icon: 'office' as const },
    { name: 'Maestranza Curicó', address: 'Cardenal Caro, Curicó', icon: 'workshop' as const },
  ],
  whatsappUrl: 'https://wa.me/56989081167',
}

export const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Soluciones', to: '/soluciones' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
]

export const socialLinks = [
  { name: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/moritthnos/' },
  { name: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61594250670688&sk=directory_contact_info' },
  { name: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/56989081167' },
  { name: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/moritt-hermanos' },
  { name: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@MorittHnos' },
]

export const footerLinks = {
  soluciones: [
    { label: 'Obras Civiles y Estructurales', to: '/soluciones/obras-civiles-y-estructurales' },
    { label: 'Frigoríficos Industriales', to: '/soluciones/frigorificos-industriales' },
    { label: 'Aislamiento Térmico', to: '/soluciones/aislamiento-termico' },
    { label: 'Movimiento de Tierras', to: '/soluciones/movimiento-de-tierras' },
  ],
  empresa: [
    { label: 'Nosotros', to: '/nosotros' },
    { label: 'Contacto', to: '/contacto' },
    { label: 'Preguntas Frecuentes', to: '/preguntas-frecuentes' },
  ],
}
