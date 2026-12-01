import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../assets/images/logo-moritt.webp'
import { solutions } from '../content/solutions'
import { siteInfo } from '../content/site'

const links = [
  { label: 'Nosotros', to: '/nosotros' },
]

export function Navbar() {
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileOpen(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [mobileOpen])

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-4 z-50 px-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'border border-white/10 bg-brand-navy/90 shadow-lg shadow-black/10 backdrop-blur-md'
            : 'border border-transparent bg-transparent shadow-none'
        }`}
      >
        <Link to="/" className="flex items-center gap-2 py-1">
          <img
            src={logo}
            alt={siteInfo.name}
            width={340}
            height={257}
            className={`w-auto transition-all duration-300 ${scrolled ? 'h-16' : 'h-28'}`}
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive ? 'text-white' : 'text-white/85 hover:text-white'
              } ${isActive ? 'after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:rounded-full after:bg-brand-accent' : ''}`
            }
          >
            Inicio
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <NavLink
              to="/soluciones"
              className={({ isActive }) =>
                `relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/85 hover:text-white'
                } ${isActive ? 'after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:rounded-full after:bg-brand-accent' : ''}`
              }
            >
              Soluciones
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="mt-0.5">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </NavLink>

            <AnimatePresence>
              {solutionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    {solutions.map((solution) => (
                      <Link
                        key={solution.slug}
                        to={`/soluciones/${solution.slug}`}
                        className="block rounded-xl px-4 py-3 text-sm font-medium text-brand-navy transition-colors hover:bg-brand-gray/10"
                      >
                        {solution.title}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/85 hover:text-white'
                } ${isActive ? 'after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:rounded-full after:bg-brand-accent' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contacto"
            className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-5 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-[#E68900]"
          >
            Contáctanos
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full text-white lg:hidden"
          aria-label="Abrir menú"
        >
          {mobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 3L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M17 3L3 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
              <path d="M0 1H20" stroke="currentColor" strokeWidth="2" />
              <path d="M0 8H20" stroke="currentColor" strokeWidth="2" />
              <path d="M0 15H20" stroke="currentColor" strokeWidth="2" />
            </svg>
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-brand-navy/95 p-4 backdrop-blur-md lg:hidden"
          >
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${isActive ? 'border-l-2 border-brand-accent bg-white/5 text-white' : 'text-white/90'}`}
            >
              Inicio
            </NavLink>
            <NavLink
              to="/soluciones"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${isActive ? 'border-l-2 border-brand-accent bg-white/5 text-white' : 'text-white/90'}`}
            >
              Soluciones
            </NavLink>
            <div className="ml-4 border-l border-white/10 pl-2">
              {solutions.map((solution) => (
                <Link
                  key={solution.slug}
                  to={`/soluciones/${solution.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-2 text-sm text-white/70"
                >
                  {solution.title}
                </Link>
              ))}
            </div>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${isActive ? 'border-l-2 border-brand-accent bg-white/5 text-white' : 'text-white/90'}`}
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contacto"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block rounded-full bg-brand-accent px-5 py-2.5 text-center text-sm font-semibold text-brand-navy"
            >
              Contáctanos
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
