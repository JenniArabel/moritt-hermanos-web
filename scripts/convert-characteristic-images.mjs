import sharp from 'sharp'
import { readdirSync, existsSync, mkdirSync, unlinkSync } from 'fs'
import { join, extname, basename } from 'path'

const SOURCE_DIR = join(process.cwd(), 'src/assets/images/incoming')
const OUTPUT_DIR = join(process.cwd(), 'src/assets/images/characteristics')

const VALID_EXTENSIONS = ['.png', '.jpg', '.jpeg']

if (!existsSync(SOURCE_DIR)) {
  mkdirSync(SOURCE_DIR, { recursive: true })
  console.log(`Created ${SOURCE_DIR} — drop images there and re-run this script.`)
  process.exit(0)
}

if (!existsSync(OUTPUT_DIR)) {
  mkdirSync(OUTPUT_DIR, { recursive: true })
}

const files = readdirSync(SOURCE_DIR).filter((f) => VALID_EXTENSIONS.includes(extname(f).toLowerCase()))

if (files.length === 0) {
  console.log(`No images found in ${SOURCE_DIR}`)
  process.exit(0)
}

console.log(`Found ${files.length} image(s) to convert.\n`)

for (const file of files) {
  const inputPath = join(SOURCE_DIR, file)
  const name = basename(file, extname(file))
  const outputPath = join(OUTPUT_DIR, `${name}.webp`)

  await sharp(inputPath).webp({ quality: 82 }).toFile(outputPath)
  unlinkSync(inputPath)

  console.log(`✓ ${file} -> characteristics/${name}.webp`)
}

console.log(`\nDone. ${files.length} image(s) converted.`)
