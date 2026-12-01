import { motion } from 'framer-motion'
import type { PropsWithChildren } from 'react'

type FadeInProps = PropsWithChildren<{
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
  className?: string
}>

const offsets = {
  up: { y: 24, x: 0 },
  left: { y: 0, x: -24 },
  right: { y: 0, x: 24 },
  none: { y: 0, x: 0 },
}

export function FadeIn({ children, delay = 0, direction = 'up', className = '' }: FadeInProps) {
  const offset = offsets[direction]
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
