import { Navigate, useParams } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { CharacteristicsShowcase } from '../components/CharacteristicsShowcase'
import { Seo } from '../components/Seo'
import { SolutionSchema } from '../components/SolutionSchema'
import { getSolutionBySlug } from '../content/solutions'
import { siteInfo } from '../content/site'

export function SolutionDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const solution = slug ? getSolutionBySlug(slug) : undefined

  if (!solution) {
    return <Navigate to="/soluciones" replace />
  }

  return (
    <>
      <Seo
        title={solution.title}
        description={solution.summary}
        path={`/soluciones/${solution.slug}`}
        image={`${siteInfo.url}${solution.wideImage}`}
      />

      <SolutionSchema solution={solution} />
      
      <PageHero title={solution.title} subtitle={solution.subtitle} />

      <section className="bg-slate-50 pb-16 pt-10 sm:pb-20 lg:pb-24 lg:pt-16">
        <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-8">
          <CharacteristicsShowcase
            key={solution.slug}
            title={`¿Qué incluye\n${solution.title}?`}
            items={solution.characteristics}
            images={solution.gallery ?? [solution.wideImage]}
            imageAlt={solution.title}
          />
        </div>
      </section>

      <CTASection title={solution.ctaTitle} description={solution.ctaText} />
    </>
  )
}

