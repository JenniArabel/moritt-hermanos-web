import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { FadeIn } from '../components/FadeIn'
import { SolutionTile } from '../components/SolutionTile'
import { CTASection } from '../components/CTASection'
import { FaqCallout } from '../components/FaqCallout'
import { Seo } from '../components/Seo'
import { LocalBusinessSchema } from '../components/LocalBusinessSchema'
import { solutions } from '../content/solutions'
import { hero, midCta, faqTeaser } from '../content/home'
import heroBg from '../assets/images/hero-bg.webp'
import heroBgMobile from '../assets/images/hero-bg-mobile.webp'

export function HomePage() {
  return (
    <>
      <Seo
        title="Construcción y Soluciones Industriales en Chile"
        description="Soluciones integrales en construcción e instalaciones industriales: obras civiles, frigoríficos, aislamiento térmico, movimiento de tierras e impermeabilización con poliurea."
        path="/"
      />
      <LocalBusinessSchema />

      <section className="relative flex min-h-svh items-center overflow-hidden pt-28">
        <img
          src={heroBg}
          srcSet={`${heroBgMobile} 960w, ${heroBg} 1920w`}
          sizes="100vw"
          width={1920}
          height={1072}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-dark/70 via-brand-navy/45 to-brand-navy/10" />
        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
          </motion.div>
        </Container>
      </section>

      <section className="bg-slate-50">
        <div className="flex w-full flex-col">
          {solutions.map((solution, i) => (
            <FadeIn key={solution.slug} delay={i * 0.08}>
              <SolutionTile solution={solution} />
            </FadeIn>
          ))}
        </div>
      </section>

      <CTASection title={midCta.title} description={midCta.description} ctaLabel={midCta.cta.label} ctaTo={midCta.cta.to} />

      <FaqCallout
        title={faqTeaser.title}
        description={faqTeaser.description}
        ctaLabel={faqTeaser.cta.label}
        ctaTo={faqTeaser.cta.to}
      />
    </>
  )
}
