import { motion, useReducedMotion, type Variants } from 'motion/react'
import { ComparisonCard } from '../../../components/ui/ComparisonCard'
import { ParallaxWord } from '../../../components/ui/ParallaxWord'
import { Reveal } from '../../../components/ui/Reveal'
import { COMPARISONS } from '../../../data/comparisons'

const EASE = [0.22, 1, 0.36, 1] as const

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

export function Compare() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="comparar" className="relative isolate overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative mb-12 flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <ParallaxWord className="absolute -top-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[22vw] leading-none whitespace-nowrap text-bone/3 uppercase md:left-0 md:translate-x-0 md:text-[14vw]">
            Versus
          </ParallaxWord>
          <div>
            <Reveal>
              <p className="mb-3 font-mono text-xs font-semibold tracking-[0.2em] text-red-soft uppercase">
                Según cómo lo vas a usar
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl leading-none text-bone uppercase md:text-7xl">Comparar</h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <a
              href="/comparar"
              className="inline-block rounded-full border border-bone/15 px-6 py-3 text-sm font-semibold tracking-wide text-bone uppercase transition-[border-color,box-shadow] duration-300 hover:border-red hover:shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]"
            >
              Ver todas
            </a>
          </Reveal>
        </div>

        <motion.ul
          variants={grid}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {COMPARISONS.map((comparison, index) => (
            <motion.li key={comparison.slug} variants={item}>
              <ComparisonCard comparison={comparison} index={index} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
