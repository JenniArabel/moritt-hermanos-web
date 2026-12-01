import { PageHero } from '../components/PageHero'
import { Container } from '../components/Container'
import { FadeIn } from '../components/FadeIn'
import { CTASection } from '../components/CTASection'
import { ProcessSteps } from '../components/ProcessSteps'
import { Seo } from '../components/Seo'
import { about } from '../content/about'
import { midCta } from '../content/home'
import brochureCover from '../assets/images/brochure-cover.webp'
import aboutImg from '../assets/images/about-moritt.webp'

export function AboutPage() {
  return (
    <>
      <Seo
        title="Nosotros"
        description="Más de 20 años de trayectoria en construcción e instalaciones industriales en Chile. Conoce la historia y el equipo de Moritt Hermanos."
        path="/nosotros"
      />
      <PageHero title="Nosotros" />

      <FadeIn>
        <img src={aboutImg} alt="Equipo Moritt Hermanos" className="aspect-[32/10] w-full object-cover" />
      </FadeIn>

      <section className="py-24">
        <Container>
          <FadeIn delay={0.1}>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
              <h2 className="text-3xl font-bold text-brand-navy sm:text-4xl lg:text-5xl">{about.title}</h2>

              <div className="space-y-4">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-lg text-slate-600">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </FadeIn>

        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <FadeIn>
            <div className="grid items-center gap-10 rounded-2xl bg-brand-navy p-8 sm:p-12 md:grid-cols-[minmax(0,260px)_1fr] md:gap-14">
              <a
                href="/brochure-moritt.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver brochure de Moritt Hermanos (PDF)"
                className="mx-auto block w-48 overflow-hidden rounded-md shadow-2xl transition-transform hover:-translate-y-1 md:w-full"
              >
                <img
                  src={brochureCover}
                  alt="Portada del brochure de Moritt Hermanos"
                  width={1000}
                  height={1415}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </a>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">Conoce Moritt Hermanos</h2>
                <p className="mt-4 text-white/70">
                  Descarga nuestro brochure para conocer con más detalle nuestras soluciones.
                </p>
                <a
                  href="/brochure-moritt.pdf"
                  download="Brochure-Moritt-Hermanos.pdf"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-accent px-7 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-[#E68900]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                  </svg>
                  Descargar Brochure
                </a>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      <ProcessSteps />

      <CTASection title={midCta.title} description={midCta.description} ctaLabel={midCta.cta.label} ctaTo={midCta.cta.to} />
    </>
  )
}
