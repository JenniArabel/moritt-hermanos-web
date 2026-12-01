import { Link } from 'react-router-dom'
import { FadeIn } from './FadeIn'
import { Container } from './Container'

type CTASectionProps = {
  title: string
  description: string
  ctaLabel?: string
  ctaTo?: string
}

export function CTASection({ title, description, ctaLabel = 'Contáctanos', ctaTo = '/contacto' }: CTASectionProps) {
  return (
    <section className="bg-brand-navy py-20">
      <Container className="max-w-3xl text-center">
        <FadeIn>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 text-white/70">{description}</p>
          <Link
            to={ctaTo}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-accent px-7 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-[#E68900]"
          >
            {ctaLabel}
          </Link>
        </FadeIn>
      </Container>
    </section>
  )
}
