import { motion, useReducedMotion, type Variants } from 'motion/react'
import { ComparisonCard } from '../../../components/ui/ComparisonCard'
import { Reveal } from '../../../components/ui/Reveal'
import { SectionHeader } from '../../../components/ui/SectionHeader'
import { TextLink } from '../../../components/ui/TextLink'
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
    <section id="comparar" aria-labelledby="comparar-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          id="comparar-title"
          title="Comparar"
          intro="Según cómo lo vas a usar, qué tipo de equipo conviene."
          action={<TextLink href="/comparar">Ver todas</TextLink>}
        />

        <motion.ul
          variants={grid}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {COMPARISONS.map((comparison) => (
            <motion.li key={comparison.slug} variants={item} className="h-full">
              <ComparisonCard comparison={comparison} />
            </motion.li>
          ))}
        </motion.ul>

        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-bone/70">¿Ya tienes modelos en mente? Ponlos lado a lado.</p>
          <a
            href="/comparar-modelos"
            className="inline-flex min-h-11 items-center rounded-full bg-red px-8 py-3.5 text-base font-semibold text-bone shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-colors duration-300 hover:bg-red-600"
          >
            Comparar modelos
          </a>
        </Reveal>
      </div>
    </section>
  )
}
