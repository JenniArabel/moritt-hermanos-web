import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import type { Solution } from '../content/solutions'

export function SolutionTabShowcase({ solutions }: { solutions: Solution[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const active = solutions[activeIndex]

  useEffect(() => {
    if (!menuOpen) return
    const close = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [menuOpen])

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,280px)_1fr]">
      <div ref={menuRef} className="relative lg:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-haspopup="listbox"
          aria-expanded={menuOpen}
          className="flex w-full items-center gap-3 rounded-xl border border-brand-navy bg-brand-navy px-4 py-3.5 text-left text-sm font-semibold text-white shadow-md"
        >
          <span className="flex-1">{active.title}</span>
          <svg
            width="14"
            height="8"
            viewBox="0 0 14 8"
            fill="none"
            className={`shrink-0 transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`}
          >
            <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              role="listbox"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
            >
              {solutions.map((solution, i) => {
                const isActive = i === activeIndex
                return (
                  <li key={solution.slug}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveIndex(i)
                        setMenuOpen(false)
                      }}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-brand-navy transition-colors ${
                        isActive ? 'bg-brand-navy/5' : 'hover:bg-slate-50'
                      }`}
                    >
                      {solution.title}
                    </button>
                  </li>
                )
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      <div className="hidden flex-col gap-3 lg:flex">
        {solutions.map((solution, i) => {
          const isActive = i === activeIndex
          return (
            <button
              key={solution.slug}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? 'border-brand-navy bg-brand-navy text-white shadow-md'
                  : 'border-slate-200 bg-white text-brand-navy hover:border-brand-navy/30 hover:bg-slate-50'
              }`}
            >
              {solution.title}
            </button>
          )
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={active.wideImage}
              src={active.wideImage}
              alt={active.title}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[16/7]"
            />
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/40 to-transparent px-5 pb-5 pt-16 lg:hidden">
            <h3 className="text-2xl font-bold leading-tight text-white">{active.title}</h3>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="p-5 lg:p-8"
          >
            <div className="hidden items-center gap-3 lg:flex">
              <h3 className="text-xl font-bold text-brand-navy">{active.title}</h3>
            </div>

            <p className="text-sm leading-relaxed text-slate-600 lg:mt-4 lg:text-base">{active.summary}</p>

            <div className="mt-5 grid grid-cols-2 gap-3 lg:mt-8 lg:flex lg:flex-wrap lg:items-center lg:justify-between">
              <Link
                to={`/soluciones/${active.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-navy px-4 py-2.5 text-sm lg:px-6 lg:py-3 font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
              >
                Ver más
              </Link>

              <Link
                to="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-4 py-2.5 text-sm lg:px-6 lg:py-3 font-semibold text-brand-navy transition-colors hover:bg-[#E68900]"
              >
                <span className="lg:hidden">Cotizar</span>
                <span className="hidden lg:inline">Solicitar Cotización</span>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                  <path d="M1 5H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M9 1L13 5L9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

