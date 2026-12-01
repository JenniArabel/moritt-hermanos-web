import { FadeIn } from './FadeIn'
import { Container } from './Container'
import { SectionBadge } from './SectionBadge'
import { process } from '../content/process'

export function ProcessSteps() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <SectionBadge>{process.badge}</SectionBadge>
          <h2 className="mt-4 text-3xl font-bold text-brand-navy sm:text-4xl">{process.title}</h2>
          <p className="mt-4 text-slate-600">{process.description}</p>
        </FadeIn>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.1} className="relative text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-navy text-lg font-bold text-white">
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-brand-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{step.description}</p>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  )
}
