import { useCallback, useEffect, useRef, useState } from 'react'
import { PageHero } from '../components/PageHero'
import { Container } from '../components/Container'
import { FadeIn } from '../components/FadeIn'
import { Seo } from '../components/Seo'
import obras from '../assets/images/solution-obras-civiles-wide.webp'
import frigorificos from '../assets/images/solution-frigorificos-wide.webp'
import aislamiento from '../assets/images/solution-aislamiento-wide.webp'
import tierras from '../assets/images/solution-movimiento-tierras-wide.webp'
import impermeabilizacion from '../assets/images/solution-impermeabilizacion-wide.webp'

type Project = {
  name: string
  /** Fotos del proyecto; las vacías se muestran como espacio reservado. */
  images: (string | null)[]
}

// Prototipo: imágenes de ejemplo. Reemplazar por proyectos reales (nombre + fotos).
const projects: Project[] = [
  { name: 'Nombre Proyecto', images: [obras, tierras] },
  { name: 'Nombre Proyecto', images: [frigorificos, aislamiento, impermeabilizacion, obras] },
]

function ArrowButton({ direction, label, onClick }: { direction: 'prev' | 'next'; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-accent text-brand-navy transition-colors hover:bg-[#E68900]"
    >
      <svg viewBox="0 0 24 24" className={`h-5 w-5 ${direction === 'prev' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

function ProjectRow({ project }: { project: Project }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const updateArrows = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setCanPrev(track.scrollLeft > 8)
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 8)
  }, [])

  useEffect(() => {
    updateArrows()
    window.addEventListener('resize', updateArrows)
    return () => window.removeEventListener('resize', updateArrows)
  }, [updateArrows])

  function scroll(direction: 1 | -1) {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div>
      <div className="flex items-center gap-6">
        <h2 className="shrink-0 text-lg font-bold text-brand-navy">{project.name}</h2>
        <div className="h-0.5 flex-1 bg-brand-navy" />
      </div>

      <div className="mt-6 flex items-center gap-4">
        {/* Se reserva el espacio de cada flecha para que el carrusel no salte al aparecer/desaparecer */}
        <div className="h-11 w-11 shrink-0">
          {canPrev && <ArrowButton direction="prev" label={`Ver fotos anteriores de ${project.name}`} onClick={() => scroll(-1)} />}
        </div>

        <div
          ref={trackRef}
          onScroll={updateArrows}
          className="flex min-w-0 flex-1 snap-x snap-mandatory items-center gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {project.images.map((src, index) => (
            <div
              key={index}
              className="aspect-[4/3] w-52 shrink-0 snap-start overflow-hidden rounded-2xl border-2 border-brand-navy/70 bg-slate-100 sm:w-72"
            >
              {src && (
                <img
                  src={src}
                  alt={`${project.name} ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          ))}
        </div>

        <div className="h-11 w-11 shrink-0">
          {canNext && <ArrowButton direction="next" label={`Ver más fotos de ${project.name}`} onClick={() => scroll(1)} />}
        </div>
      </div>
    </div>
  )
}

export function ProjectsPage() {
  return (
    <>
      <Seo
        title="Proyectos"
        description="Conoce los proyectos de construcción e instalaciones industriales ejecutados por Moritt Hermanos en Chile."
        path="/proyectos"
      />
      <PageHero title="Proyectos" />

      <section className="py-24">
        <Container>
          <div className="space-y-16">
            {projects.map((project, index) => (
              <FadeIn key={index}>
                <ProjectRow project={project} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
