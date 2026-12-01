import sharp from 'sharp'
import { join } from 'path'

const IMAGES_DIR = join(process.cwd(), 'src/assets/images')

const targets = [
  { name: 'solution-frigorificos-wide', desktopWidth: 1600, mobileWidth: 900, quality: 68 },
  { name: 'solution-aislamiento-wide', desktopWidth: 1600, mobileWidth: 900, quality: 68 },
  { name: 'solution-movimiento-tierras-wide', desktopWidth: 1600, mobileWidth: 900, quality: 68 },
]

for (const { name, desktopWidth, mobileWidth, quality } of targets) {
  const input = join(IMAGES_DIR, `${name}.webp`)
  const desktopOut = join(IMAGES_DIR, `${name}.webp`)
  const desktopTmp = join(IMAGES_DIR, `${name}.new.webp`)
  const mobileOut = join(IMAGES_DIR, `${name}-mobile.webp`)

  const buffer = await sharp(input).toBuffer()

  await sharp(buffer)
    .resize({ width: desktopWidth, withoutEnlargement: true })
    .webp({ quality })
    .toFile(desktopTmp)

  await sharp(buffer)
    .resize({ width: mobileWidth, withoutEnlargement: true })
    .webp({ quality })
    .toFile(mobileOut)

  console.log(`✓ ${name}: wrote ${name}.new.webp (${desktopWidth}w) + ${name}-mobile.webp (${mobileWidth}w) at q${quality}`)
}

console.log('\nDone.')
