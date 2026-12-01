import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import logo from '../assets/images/logo-wsp-avatar.webp'
import backgroundWsp from '../assets/images/background-whatsapp.webp'
import { siteInfo } from '../content/site'
import { pushDataLayerEvent } from '../lib/analytics'
import { COOKIE_BANNER_VISIBILITY_EVENT, type CookieBannerVisibilityDetail } from '../lib/consent'

const AUTO_OPEN_DELAY_MS = 4000

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasAutoOpened, setHasAutoOpened] = useState(false)
  const [bannerLift, setBannerLift] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true)
      setHasAutoOpened(true)
    }, AUTO_OPEN_DELAY_MS)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    function handleBannerVisibility(event: Event) {
      const { visible, height } = (event as CustomEvent<CookieBannerVisibilityDetail>).detail
      setBannerLift(visible ? height : 0)
    }

    window.addEventListener(COOKIE_BANNER_VISIBILITY_EVENT, handleBannerVisibility)
    return () => window.removeEventListener(COOKIE_BANNER_VISIBILITY_EVENT, handleBannerVisibility)
  }, [])

  const chatLinkProps = {
    href: siteInfo.whatsappUrl,
    target: '_blank',
    rel: 'noopener noreferrer',
    onClick: () => pushDataLayerEvent('whatsapp_click', { placement: 'floating_button' }),
  }

  return (
    <motion.div
      initial={false}
      animate={{ y: -bannerLift }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      {isOpen && (
        <div
          className={`w-72 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 sm:w-80 ${
            hasAutoOpened ? 'whatsapp-chat-in' : ''
          }`}
          role="dialog"
          aria-label="Chat de WhatsApp"
        >
          <div className="flex items-center justify-between bg-[#25D366] px-4 py-3">
            <a {...chatLinkProps} className="flex items-center gap-2">
              <div className="h-13 w-13 shrink-0 overflow-hidden rounded-full bg-white">
                <img src={logo} alt={siteInfo.name} className="h-full w-full rounded-full object-cover" />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">{siteInfo.name}</p>

                <p className="text-xs text-white/80">En línea</p>
              </div>
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-full p-1 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div
            className="bg-[#e5ded8] bg-cover bg-center px-4 py-4"
            style={{ backgroundImage: `url(${backgroundWsp})` }}
          >
            <a {...chatLinkProps} className="block max-w-[85%] rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm">
              <p className="text-sm text-gray-800">
                ¡Hola! 👋 ¿En qué podemos ayudarle?
              </p>
            </a>
          </div>

          <a
            {...chatLinkProps}
            className="flex items-center justify-center gap-2 bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5b]"
          >
            Iniciar conversación
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Cerrar chat de WhatsApp' : 'Abrir chat de WhatsApp'}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-10 w-10">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.764.462 3.489 1.34 5.004L2 22l5.117-1.342a9.96 9.96 0 0 0 4.887 1.244h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.18-2.929-7.07a9.935 9.935 0 0 0-7.072-2.832zm0 18.166h-.003a8.16 8.16 0 0 1-4.158-1.14l-.298-.177-3.037.797.811-2.96-.194-.304a8.147 8.147 0 0 1-1.25-4.35c0-4.505 3.666-8.17 8.172-8.17a8.12 8.12 0 0 1 5.78 2.396 8.12 8.12 0 0 1 2.393 5.777c0 4.505-3.667 8.17-8.216 8.17z" />
        </svg>
      </button>
    </motion.div>
  )
}
