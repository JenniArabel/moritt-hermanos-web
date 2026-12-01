import { useEffect, type PropsWithChildren } from 'react'
import { createLenis, destroyLenis } from '../lib/lenis'

export function SmoothScroll({ children }: PropsWithChildren) {
  useEffect(() => {
    createLenis()
    return () => destroyLenis()
  }, [])

  return <>{children}</>
}
