import { Link } from 'react-router-dom'
import { FadeIn } from './FadeIn'
import { Container } from './Container'

type FaqCalloutProps = {
  title: string
  description: string
  ctaLabel: string
  ctaTo: string
}

export function FaqCallout({ title, description, ctaLabel, ctaTo }: FaqCalloutProps) {
  return (
    <section className="bg-brand-navy py-20 sm:py-24">
      <Container className="max-w-2xl">
        <FadeIn>
          <div className="flex flex-col items-center rounded-3xl border border-white/10 bg-white/5 px-8 py-12 text-center backdrop-blur-sm sm:px-14 sm:py-16">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-accent/15">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-brand-accent">
                <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.33c-.72.28-1.4.87-1.4 1.67v.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="17" r="0.9" fill="currentColor" />
              </svg>
            </div>

            <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">{title}</h2>

            <p className="mt-3 text-sm text-white/70 sm:text-base">{description}</p>

            <Link
              to={ctaTo}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-accent px-7 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-accent-dark"
            >
              {ctaLabel}
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
