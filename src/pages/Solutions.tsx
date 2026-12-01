import { PageHero } from '../components/PageHero'
import { FadeIn } from '../components/FadeIn'
import { SolutionTabShowcase } from '../components/SolutionTabShowcase'
import { CTASection } from '../components/CTASection'
import { Seo } from '../components/Seo'
import { solutions } from '../content/solutions'
import { midCta } from '../content/home'

export function SolutionsPage() {
  return (
    <>
      <Seo
        title="Soluciones"
        description="Obras civiles, frigoríficos industriales, aislamiento térmico, movimiento de tierras e impermeabilización con poliurea. Conoce todas las soluciones de Moritt Hermanos."
        path="/soluciones"
      />

      <PageHero title="Nuestras Soluciones" />

      <section className="py-10">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <FadeIn delay={0.1}>
            <SolutionTabShowcase solutions={solutions} />
          </FadeIn>
        </div>
      </section>

      <CTASection title={midCta.title} description={midCta.description} ctaLabel={midCta.cta.label} ctaTo={midCta.cta.to} />
    </>
  )
}

