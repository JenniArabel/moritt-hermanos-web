# Moritt Hermanos — Sitio web corporativo

Sitio web de **Moritt Hermanos**, empresa chilena de construcción y soluciones industriales (obras civiles, frigoríficos, aislamiento, movimiento de tierras y poliurea).

🌐 **En producción:** [moritthermanos.com](https://moritthermanos.com)

> Este repositorio es una copia pública del código para mi portafolio. Desarrollé el sitio como freelance en 2026. Marca, textos e imágenes pertenecen a Moritt Hermanos.

| Escritorio | Móvil |
| --- | --- |
| ![Inicio en escritorio](docs/captura-desktop.png) | ![Inicio en móvil](docs/captura-mobile.png) |

## Mi aporte

- Diseñé y desarrollé el sitio completo, desde el primer commit hasta el lanzamiento en producción (octubre 2026).
- **SEO técnico:** prerenderizado de cada ruta en el build, metadatos con `react-helmet-async`, datos estructurados JSON-LD (LocalBusiness, FAQ, servicios), sitemap, imagen Open Graph generada por script y `llms.txt` para buscadores con IA.
- **Formulario de cotización** conectado a una API Laravel propia, con reCAPTCHA v3 y número de seguimiento por solicitud.
- **Analítica:** Google Tag Manager (GA4 y Microsoft Clarity) con banner de consentimiento de cookies.
- **Testing:** tests unitarios y de componentes con Vitest y React Testing Library, y tests end to end con Playwright (navegación, contacto, móvil y accesibilidad).
- **Rendimiento:** scripts propios para convertir y optimizar imágenes a WebP con `sharp`.
- Despliegue en un servidor Apache detrás de nginx, con reglas de redirección y HTTPS.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Framer Motion](https://motion.dev/) y [Lenis](https://lenis.darkroom.engineering/)
- [react-helmet-async](https://github.com/staylor/react-helmet-async) para SEO
- [Vitest](https://vitest.dev/), [React Testing Library](https://testing-library.com/) y [Playwright](https://playwright.dev/)
- [oxlint](https://oxc.rs/) como linter

## Páginas

| Ruta | Descripción |
| --- | --- |
| `/` | Inicio |
| `/soluciones` | Listado de soluciones |
| `/soluciones/:slug` | Detalle de cada solución |
| `/nosotros` | Quiénes somos |
| `/proyectos` | Galería de proyectos (en preparación) |
| `/preguntas-frecuentes` | Preguntas frecuentes |
| `/contacto` | Datos de contacto y formulario de cotización |

## Cómo levantar el proyecto

Requisitos: Node.js 20 o superior.

```bash
npm install
cp .env.example .env   # opcional: solo hace falta para el formulario y la analítica
npm run dev
```

El sitio queda disponible en `http://localhost:5173`.

## Variables de entorno

| Variable | Descripción |
| --- | --- |
| `VITE_API_URL` | URL de la API que recibe el formulario de contacto |
| `VITE_RECAPTCHA_SITE_KEY` | Site key de reCAPTCHA v3 |
| `VITE_GTM_ID` | ID del contenedor de Google Tag Manager |

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Type-check, build de producción y prerenderizado de rutas |
| `npm run preview` | Sirve el build de producción localmente |
| `npm test` | Tests unitarios con Vitest |
| `npm run test:e2e` | Tests end to end con Playwright |
| `npm run lint` | Linter (oxlint) |

## Estructura

```
e2e/                 # Tests end to end (Playwright)
scripts/             # Prerenderizado, og-image y optimización de imágenes
public/              # Favicons, og-image, robots.txt, llms.txt
src/
├── assets/images/   # Imágenes e íconos
├── components/      # Componentes reutilizables de UI
├── content/         # Contenido de texto de cada sección/página
├── lib/             # Utilidades (analítica, consentimiento, reCAPTCHA, slugify)
├── pages/           # Páginas enrutadas
├── App.tsx          # Definición de rutas
└── main.tsx         # Punto de entrada
```

## Licencia

Código bajo licencia MIT (ver [LICENSE](LICENSE)). La marca, los textos y las imágenes son de Moritt Hermanos y no están incluidos en esa licencia.
