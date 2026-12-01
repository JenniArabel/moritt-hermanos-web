import { motion } from 'framer-motion'
import { Container } from './Container'

type PageHeroProps = {
  title: string
  subtitle?: string
}

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-brand-navy pt-44 pb-10">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >

          <h1 className="text-4xl font-semibold uppercase tracking-tight text-white sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-3 text-lg font-medium text-white/80 sm:text-xl">{subtitle}</p>}

        </motion.div>
      </Container>
    </section>
  )
}
