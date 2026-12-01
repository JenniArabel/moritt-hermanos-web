import { PageHero } from '../components/PageHero'
import { Container } from '../components/Container'
import { FadeIn } from '../components/FadeIn'
import { Seo } from '../components/Seo'
import { FaqSchema } from '../components/FaqSchema'
import { FaqAccordion } from '../components/FaqAccordion'
import { CTASection } from '../components/CTASection'
import { faq } from '../content/faq'

export function FaqPage() {
  return (
    <>
      <Seo title="Preguntas Frecuentes" description={faq.description} path="/preguntas-frecuentes" />

      <FaqSchema />

      <PageHero title="Preguntas Frecuentes" />

      <section className="py-24">
        <Container className="max-w-3xl">
          <FadeIn>
            <p className="text-center text-base text-slate-500">{faq.description}</p>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-10">
            <FaqAccordion items={faq.items} />
          </FadeIn>
        </Container>
      </section>

      <CTASection
        title="¿Tienes otra pregunta?"
        description="Escríbenos y nuestro equipo te ayudará a encontrar la solución ideal para tu proyecto."
      />
    </>
  )
}
