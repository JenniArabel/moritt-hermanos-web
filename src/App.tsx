import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { SmoothScroll } from './components/SmoothScroll'
import { WhatsAppButton } from './components/WhatsAppButton'
import { CookieConsentBanner } from './components/CookieConsentBanner'
import { getLenis } from './lib/lenis'
import { pushDataLayerEvent } from './lib/analytics'
import { HomePage } from './pages/Home'
import { SolutionsPage } from './pages/Solutions'
import { SolutionDetailPage } from './pages/SolutionDetail'
import { AboutPage } from './pages/About'
import { ProjectsPage } from './pages/Projects'
import { ContactPage } from './pages/Contact'
import { FaqPage } from './pages/Faq'
import { NotFoundPage } from './pages/NotFound'

function ScrollToTop() {
  const { pathname, search } = useLocation()
  const isFirstRender = useRef(true)

  useEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true })

    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    pushDataLayerEvent('page_view', { page_path: pathname + search })
  }, [pathname, search])
  return null
}

function App() {
  return (
    <SmoothScroll>
      <div className="flex min-h-screen flex-col">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/soluciones" element={<SolutionsPage />} />
            <Route path="/soluciones/:slug" element={<SolutionDetailPage />} />
            <Route path="/nosotros" element={<AboutPage />} />
            <Route path="/proyectos" element={<ProjectsPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="/preguntas-frecuentes" element={<FaqPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <CookieConsentBanner />
      </div>
    </SmoothScroll>
  )
}

export default App
