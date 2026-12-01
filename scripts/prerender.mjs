import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const distDir = join(root, 'dist')
const ssrEntry = join(root, 'dist-server', 'entry-server.js')

const { render, staticRoutes: routes, siteInfo } = await import(`file://${ssrEntry}`)

const template = readFileSync(join(distDir, 'index.html'), 'utf-8')

function writeRoute(route) {
  const fullHtml = render(route)
  const head = fullHtml.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? ''
  const bodyInner = fullHtml.match(/<body>([\s\S]*)<\/body>/)?.[1] ?? ''

  const page = template
    .replace(/<title>.*?<\/title>/s, '')
    .replace('</head>', `${head}\n  </head>`)
    .replace('<div id="root"></div>', bodyInner)

  const outDir = route === '/' ? distDir : join(distDir, route)
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'index.html'), page)
  console.log(`prerendered ${route}`)
}

for (const route of routes) {
  writeRoute(route)
}

writeRoute('/404')

const today = new Date().toISOString().slice(0, 10)

function priorityFor(route) {
  if (route === '/') return '1.0'
  if (route === '/soluciones') return '0.9'
  if (route.startsWith('/soluciones/')) return '0.8'
  if (route === '/proyectos') return '0.7'
  return '0.6'
}

function changefreqFor(route) {
  if (route === '/proyectos') return 'weekly'
  if (route === '/nosotros' || route === '/contacto') return 'yearly'
  return 'monthly'
}

const urlTags = routes
  .map((route) => {
    const loc = `${siteInfo.url}${route === '/' ? '/' : route}`
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreqFor(route)}</changefreq>
    <priority>${priorityFor(route)}</priority>
  </url>`
  })
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlTags}
</urlset>
`
writeFileSync(join(distDir, 'sitemap.xml'), sitemap)
console.log('generated sitemap.xml')

rmSync(join(root, 'dist-server'), { recursive: true, force: true })
