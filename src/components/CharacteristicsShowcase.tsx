import { animate, motion, useMotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { SolutionType } from '../content/solutions'
import { thumbnailFor } from '../lib/thumbnails'

const AUTOPLAY_MS = 8000
const SWIPE_PX = 50
const SWIPE_VELOCITY = 500

const mod = (n: number, m: number) => ((n % m) + m) % m

export function CharacteristicsShowcase({
  title,
  items,
  images,
  imageAlt,
}: {
  title: string
  items: SolutionType[]
  images: string[]
  imageAlt: string
}) {
  const total = images.length
  const [pos, setPos] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [width, setWidth] = useState(0)
  const activeIndex = mod(pos, total)

  const x = useMotionValue(0)
  const frameRef = useRef<HTMLDivElement>(null)
  const prevPos = useRef(0)
  const stripRef = useRef<HTMLDivElement>(null)
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])

  const step = (delta: number) => {
    setAutoplay(false)
    setPos((p) => p + delta)
  }

  const goTo = (index: number) => {
    setAutoplay(false)
    setPos((p) => {
      let delta = mod(index - p, total)
      if (delta > total / 2) delta -= total
      return p + delta
    })
  }

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const measure = () => setWidth(frame.clientWidth)
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const target = -pos * width
    if (Math.abs(pos - prevPos.current) <= 1 && width > 0) {
      animate(x, target, { type: 'tween', duration: 0.3, ease: 'easeOut' })
    } else {
      x.set(target)
    }
    prevPos.current = pos
  }, [pos, width, x])

  useEffect(() => {
    if (total < 2 || !autoplay) return
    const timer = setTimeout(() => setPos((p) => p + 1), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [pos, total, autoplay])

  useEffect(() => {
    if (total < 2) return
    for (const offset of [1, -1]) {
      const preload = new Image()
      preload.src = images[mod(activeIndex + offset, total)]
    }
  }, [activeIndex, images, total])

  useEffect(() => {
    const strip = stripRef.current
    const thumb = thumbRefs.current[activeIndex]
    if (!strip || !thumb) return
    strip.scrollTo?.({ left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2, behavior: 'smooth' })
  }, [activeIndex])

  const slots = total > 1 ? [pos - 1, pos, pos + 1] : [0]

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:gap-10">
      <div className="min-w-0 space-y-3">
        <div
          ref={frameRef}
          className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-sm sm:aspect-[3/2] lg:aspect-[16/9]"
        >
          <motion.div
            className="absolute inset-0"
            style={{ x }}
            drag={total > 1 ? 'x' : false}
            dragConstraints={{ left: -(pos + 1) * width, right: -(pos - 1) * width }}
            dragElastic={0}
            dragMomentum={false}
            onDragStart={() => setAutoplay(false)}
            onDragEnd={(_, { offset, velocity }) => {
              if (offset.x < -SWIPE_PX || velocity.x < -SWIPE_VELOCITY) setPos((p) => p + 1)
              else if (offset.x > SWIPE_PX || velocity.x > SWIPE_VELOCITY) setPos((p) => p - 1)
              else animate(x, -pos * width, { type: 'tween', duration: 0.2, ease: 'easeOut' })
            }}
          >
            {slots.map((slot) => {
              const index = mod(slot, total)
              const isActive = slot === pos
              return (
                <img
                  key={slot}
                  src={images[index]}
                  alt={isActive ? `${imageAlt} (${index + 1} de ${total})` : ''}
                  aria-hidden={isActive ? undefined : true}
                  loading={slot === 0 ? 'eager' : 'lazy'}
                  fetchPriority={slot === 0 ? 'high' : 'auto'}
                  width={895}
                  height={670}
                  decoding="async"
                  draggable={false}
                  className="absolute top-0 h-full w-full select-none object-cover"
                  style={{ left: `${slot * 100}%` }}
                />
              )
            })}
          </motion.div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Imagen anterior"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-navy shadow-md transition-colors hover:bg-white sm:left-4 sm:h-11 sm:w-11"
              >
                <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                  <path d="M9 1L2 8L9 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Imagen siguiente"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-navy shadow-md transition-colors hover:bg-white sm:right-4 sm:h-11 sm:w-11"
              >
                <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                  <path d="M1 1L8 8L1 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}
        </div>

        {total > 1 && (
          <div ref={stripRef} className="relative flex gap-2 overflow-x-auto scroll-smooth sm:gap-3">
            {images.map((src, i) => (
              <button
                key={src}
                ref={(el) => {
                  thumbRefs.current[i] = el
                }}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ver imagen ${i + 1}`}
                aria-current={i === activeIndex}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl transition-all duration-300 sm:h-16 sm:w-24 ${
                  i === activeIndex ? 'opacity-100' : 'opacity-50 saturate-50 hover:opacity-100 hover:saturate-100'
                }`}
              >
                <img src={thumbnailFor(src)} alt="" width={240} height={180} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-1 bg-white transition-transform duration-300 ${
                    i === activeIndex ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="whitespace-pre-line text-2xl font-bold text-brand-navy lg:text-3xl">{title}</h2>

        <ul className="mt-5 flex list-none flex-wrap gap-2.5">
          {items.map((item) => (
            <li
              key={item.title}
              className="cursor-default select-none rounded-full bg-brand-navy/10 px-4 py-2 text-sm font-semibold leading-snug text-brand-navy"
            >
              {item.title}
              {item.description && <span className="sr-only">. {item.description}</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
