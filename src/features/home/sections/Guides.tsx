import { motion, useReducedMotion, type Variants } from 'motion/react'
import { GuideCard } from '../../../components/ui/GuideCard'
import { SectionHeader } from '../../../components/ui/SectionHeader'
import { GUIDE_CARDS } from '../../../data/guideCards'

const EASE = [0.22, 1, 0.36, 1] as const

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

export function Guides() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="guias" aria-labelledby="guias-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader id="guias-title" title="Guías" intro="Qué mirar antes de elegir cada tipo de equipo, en simple." />

        <motion.div
          variants={grid}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {GUIDE_CARDS.map((guide) => (
            <motion.div key={guide.slug} variants={item} className="h-full">
              <GuideCard guide={guide} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
