import { motion, useReducedMotion, type Variants } from 'motion/react'
import { GuideCard } from '../../../components/ui/GuideCard'
import { ParallaxWord } from '../../../components/ui/ParallaxWord'
import { Reveal } from '../../../components/ui/Reveal'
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
    <section id="guias" className="relative isolate overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative mb-12 text-center md:text-left">
          <ParallaxWord className="absolute -top-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[22vw] leading-none whitespace-nowrap text-bone/3 uppercase md:left-0 md:translate-x-0 md:text-[14vw]">
            Equipos
          </ParallaxWord>
          <Reveal>
            <p className="mb-3 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">
              Qué mirar antes de elegir
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-none text-bone uppercase md:text-7xl">Guías</h2>
          </Reveal>
        </div>

        <motion.div
          variants={grid}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {GUIDE_CARDS.map((guide, index) => (
            <motion.div key={guide.slug} variants={item}>
              <GuideCard guide={guide} index={index} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
