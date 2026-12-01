import logo from '../assets/images/logo-moritt.webp'
import { PhoneIcon } from './PhoneIcon'
import { LocationIcon } from './LocationIcon'
import { siteInfo, socialLinks } from '../content/site'
import { resetConsent } from '../lib/consent'

const iconPaths: Record<string, string> = {
  instagram:
    'M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.256 1.216.6 1.772 1.153.5.5.888 1.11 1.153 1.772.248.637.415 1.363.465 2.428.05 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.217 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.248-1.363.415-2.428.465-1.066.05-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.217-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.065.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.637-.248 1.363-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.25a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5zm5.5-8.9a1.17 1.17 0 1 0 0-2.34 1.17 1.17 0 0 0 0 2.34z',
  facebook:
    'M13.5 21v-8.06h2.72l.4-3.16h-3.12V7.75c0-.92.26-1.54 1.58-1.54h1.68V3.4C15.98 3.28 15.03 3.2 13.9 3.2c-2.34 0-3.94 1.43-3.94 4.05v2.53H7.24v3.16h2.72V21h3.54z',
  whatsapp:
    'M12.04 2.003c-5.52 0-10 4.48-10 10 0 1.76.46 3.49 1.34 5.01L2 22l5.13-1.35a9.96 9.96 0 0 0 4.91 1.29h.01c5.52 0 10-4.48 10-10 0-2.67-1.04-5.18-2.93-7.07a9.94 9.94 0 0 0-7.08-2.93zm0 18.16h-.01a8.3 8.3 0 0 1-4.24-1.16l-.3-.18-3.04.8.81-2.96-.2-.31a8.28 8.28 0 0 1-1.27-4.38c0-4.58 3.73-8.31 8.32-8.31 2.22 0 4.31.87 5.88 2.44a8.26 8.26 0 0 1 2.43 5.88c0 4.58-3.73 8.18-8.38 8.18zm4.56-6.2c-.25-.13-1.47-.72-1.7-.8-.23-.08-.4-.13-.56.13-.17.25-.65.8-.79.96-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42-.14-.01-.31-.01-.48-.01a.92.92 0 0 0-.67.31c-.23.25-.87.85-.87 2.08s.9 2.41 1.02 2.58c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28z',
  linkedin:
    'M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z',
  youtube:
    'M23.5 6.19a2.99 2.99 0 0 0-2.1-2.12C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.57a2.99 2.99 0 0 0-2.1 2.12A31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 2.99 2.99 0 0 0 2.1 2.12c1.9.57 9.4.57 9.4.57s7.5 0 9.4-.57a2.99 2.99 0 0 0 2.1-2.12A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.6 15.5v-7l6.3 3.5-6.3 3.5z',
}

export function Footer() {
  return (
    <footer className="bg-brand-navy-dark text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <img src={logo} alt={siteInfo.name} width={340} height={257} loading="lazy" className="h-32 w-auto" />
        </div>

        <div>
          <h3 className="text-md font-semibold uppercase tracking-widest text-brand-gray-light">Contacto</h3>

          <ul className="mt-4 space-y-2.5 text-md text-white/70">
            <li>{siteInfo.email}</li>
            {siteInfo.phones.map((item) => (
              <li key={item.phone} className="flex items-center gap-2.5">
                <PhoneIcon type={item.type} className="h-5 w-5 shrink-0 text-white/70" />
                {item.phone}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-md font-semibold uppercase tracking-widest text-brand-gray-light">Direcciones</p>
          <ul className="mt-2 space-y-3 text-md text-white/70">
            {siteInfo.addresses.map((item) => (
              <li key={item.address} className="flex gap-2.5">
                <LocationIcon type={item.icon} className="h-5 w-5 shrink-0 text-white/70 mt-0.5" />
                <div>
                  {item.name && <span className="block font-medium text-white/90">{item.name}</span>}
                  {item.address}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-md font-semibold uppercase tracking-widest text-brand-gray-light">Redes Sociales</h3>

          <div className="mt-4 flex flex-wrap gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden="true">
                  <path d={iconPaths[item.name]} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="flex flex-col items-center justify-center gap-2 text-center text-xs text-white/50">
          <span>
            © {new Date().getFullYear()} {siteInfo.name}. Todos los derechos reservados.
          </span>
          <button
            type="button"
            onClick={resetConsent}
            className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-white/80"
          >
            Preferencias de cookies
          </button>
        </p>
      </div>
    </footer>
  )
}
