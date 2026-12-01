const fullImages = import.meta.glob<string>('../assets/images/characteristics/*.webp', {
  eager: true,
  import: 'default',
})
const thumbImages = import.meta.glob<string>('../assets/images/characteristics/thumbs/*.webp', {
  eager: true,
  import: 'default',
})

const thumbByFullUrl = new Map<string, string>()
for (const [path, url] of Object.entries(fullImages)) {
  const thumb = thumbImages[path.replace('/characteristics/', '/characteristics/thumbs/')]
  if (thumb) thumbByFullUrl.set(url, thumb)
}

export function thumbnailFor(src: string): string {
  return thumbByFullUrl.get(src) ?? src
}
