import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { Seo } from '../components/Seo'

export function NotFoundPage() {
  return (
    <>
      <Seo title="Página no encontrada" description="La página que buscas no existe o fue movida." path="/404" noindex />
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-gray-dark">Error 404</p>
        <h1 className="mt-3 text-3xl font-bold text-brand-navy">Página no encontrada</h1>
        <p className="mt-3 max-w-md text-sm text-slate-500">
          La página que buscas no existe o fue movida. Vuelve al inicio para seguir navegando.
        </p>
        <Link
          to="/"
          className="mt-8 rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy-light"
        >
          Volver al inicio
        </Link>
      </Container>
    </>
  )
}
