import sharp from 'sharp'
import { join } from 'path'

const IMAGES_DIR = join(process.cwd(), 'src/assets/images')
const LOGO_PATH = join(IMAGES_DIR, 'NUEVO LOGOTIPO DE MORITT HERMANOS-07.png')
const OUT = join(process.cwd(), 'public/og-image.jpg')
const WIDTH = 1200
const HEIGHT = 630

const gradient = Buffer.from(`
  <svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#001333" stop-opacity="0.92" />
        <stop offset="0.55" stop-color="#001333" stop-opacity="0.55" />
        <stop offset="1" stop-color="#001333" stop-opacity="0.1" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)" />
  </svg>`)

const logo = await sharp(LOGO_PATH).resize({ width: 380 }).toBuffer()

await sharp(join(IMAGES_DIR, 'hero-bg.webp'))
  .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'centre' })
  .composite([
    { input: gradient },
    { input: logo, left: 70, top: 172 },
  ])
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile(OUT)

console.log(`✓ wrote ${OUT}`)

const LOGO_OUT = join(process.cwd(), 'public/logo.png')
const LOGO_SIZE = 512

const logoMark = await sharp(LOGO_PATH).resize({ width: 400 }).toBuffer()

await sharp({ create: { width: LOGO_SIZE, height: LOGO_SIZE, channels: 3, background: '#003555' } })
  .composite([{ input: logoMark, gravity: 'centre' }])
  .png()
  .toFile(LOGO_OUT)

console.log(`✓ wrote ${LOGO_OUT}`)
