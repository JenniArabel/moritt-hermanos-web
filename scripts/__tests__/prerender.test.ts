// @vitest-environment node
import { execSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import { staticRoutes } from '../../src/content/routes'
import { siteInfo } from '../../src/content/site'

const root = join(__dirname, '..', '..')
const distDir = join(root, 'dist')

beforeAll(() => {
  execSync('npm run build', { cwd: root, stdio: 'pipe' })
}, 120_000)

function readRouteHtml(route: string) {
  const dir = route === '/' ? distDir : join(distDir, route)
  const file = join(dir, 'index.html')
  expect(existsSync(file), `esperaba que existiera ${file}`).toBe(true)
  return readFileSync(file, 'utf-8')
}

describe('scripts/prerender.mjs', () => {
  it('genera dist/index.html y dist-server queda limpiado al terminar', () => {
    expect(existsSync(join(distDir, 'index.html'))).toBe(true)
    expect(existsSync(join(root, 'dist-server'))).toBe(false)
  })

  it.each(staticRoutes)('prerenderiza la ruta %s sin lanzar excepciones', (route) => {
    const html = readRouteHtml(route)
    expect(html).toContain('<html')
    expect(html.length).toBeGreaterThan(0)
  })

  it('prerenderiza también /404', () => {
    const html = readRouteHtml('/404')
    expect(html).toContain('Página no encontrada')
  })

  it('cada ruta trae un <title> distinto y una meta description no vacía', () => {
    const seenTitles = new Set<string>()

    for (const route of staticRoutes) {
      const html = readRouteHtml(route)

      const title = html.match(/<title>(.*?)<\/title>/)?.[1]
      expect(title, `sin <title> en ${route}`).toBeTruthy()
      expect(title).toContain(siteInfo.name)
      expect(seenTitles.has(title!), `título duplicado "${title}" en ${route}`).toBe(false)
      seenTitles.add(title!)

      const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
      expect(description, `sin meta description en ${route}`).toBeTruthy()
      expect(description!.length).toBeGreaterThan(0)

      const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
      expect(canonical, `sin canonical en ${route}`).toBeTruthy()
      expect(canonical).toBe(`${siteInfo.url}${route}`)
    }
  })

  it('genera un sitemap.xml con una entrada por cada ruta estática', () => {
    const sitemap = readFileSync(join(distDir, 'sitemap.xml'), 'utf-8')
    expect(sitemap).toContain('<?xml version="1.0" encoding="UTF-8"?>')

    for (const route of staticRoutes) {
      const loc = `${siteInfo.url}${route}`
      expect(sitemap, `falta ${loc} en el sitemap`).toContain(`<loc>${loc}</loc>`)
    }
  })
})
