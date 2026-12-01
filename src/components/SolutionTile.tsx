import { Link } from 'react-router-dom'
import type { Solution } from '../content/solutions'

export function SolutionTile({ solution, className = '' }: { solution: Solution; className?: string }) {
  return (
    <Link
      to={`/soluciones/${solution.slug}`}
      className={`group relative block h-80 w-full overflow-hidden outline-none sm:h-[30rem] lg:h-[36rem] xl:h-[42rem] 2xl:h-[50rem] ${className}`}
    >
      <img
        src={solution.wideImage}
        srcSet={
          solution.wideImage && solution.wideImageMobile
            ? `${solution.wideImageMobile} 900w, ${solution.wideImage} 1600w`
            : undefined
        }
        sizes={solution.wideImage && solution.wideImageMobile ? '100vw' : undefined}
        width={1600}
        height={700}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full scale-100 object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-focus-visible:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/95 via-brand-navy-dark/30 to-transparent transition-opacity duration-500 group-hover:from-brand-navy-dark/95 group-hover:via-brand-navy-dark/50" />

      <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-10 lg:p-12">
        <h2 className="text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">{solution.title}</h2>
        <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
          Ver solución
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" className="transition-transform group-hover:translate-x-1">
            <path d="M1 5H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M9 1L13 5L9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  )
}

