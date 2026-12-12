import { Link, useParams } from 'react-router'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react'
import { ComparisonCard } from '../components/ui/ComparisonCard'
import { ParallaxWord } from '../components/ui/ParallaxWord'
import { COMPARISONS, findComparison } from '../data/comparisons'
import { ComparisonDetail } from '../features/compare/ComparisonDetail'
import { UseChips } from '../features/compare/UseChips'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreloader } from '../hooks/usePreloader'
import { COMPARISON_USE_LABELS } from '../types/comparison'
import { NotFoundPage } from './NotFoundPage'

const ANCHOR = 'comparativa'
const EASE = [0.22, 1, 0.36, 1] as const

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const heroItem: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
}

const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const gridItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export function ComparePage() {
  const { slug } = useParams()
  const comparison = findComparison(slug)
  const { done } = usePreloader()
  const reduceMotion = useReducedMotion()
  useDocumentTitle(comparison ? `Comparar: ${COMPARISON_USE_LABELS[comparison.use]}` : 'Comparar por uso')

  if (slug && !comparison) return <NotFoundPage />

  // Swap between comparisons: transform/opacity only
  const swap = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -12 } }

  return (
    <>
      <section className="relative isolate overflow-hidden pt-16 pb-12 md:pt-24 md:pb-16">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/20 blur-3xl"
        />
        <ParallaxWord
          distance={-20}
          className="absolute top-1/2 left-0 -z-10 -translate-y-1/2 font-display text-[32vw] leading-none whitespace-nowrap text-bone/[0.04] uppercase md:text-[22vw]"
        >
          Versus
        </ParallaxWord>

        <motion.div
          variants={heroContainer}
          initial={reduceMotion ? false : 'hidden'}
          animate={done ? 'visible' : 'hidden'}
          className="mx-auto max-w-7xl px-6"
        >
          <motion.nav variants={heroItem} aria-label="Ruta" className="mb-6 text-xs font-semibold tracking-[0.3em] uppercase">
            <Link to="/" className="text-bone/60 transition-colors duration-300 hover:text-red">
              Inicio
            </Link>
            <span className="mx-3 text-bone/30">/</span>
            <span className="text-red-soft">Comparar</span>
          </motion.nav>

          <motion.h1
            variants={heroItem}
            className="font-display text-6xl leading-[0.9] tracking-wide text-bone uppercase sm:text-7xl md:text-9xl"
          >
            Comparar <span className="text-red-soft">por uso</span>
          </motion.h1>

          <motion.p variants={heroItem} className="mt-6 max-w-2xl text-base text-bone/70 md:text-xl">
            Elige para qué lo vas a usar y te mostramos qué tipo de equipo conviene, con pros, contras y un veredicto
            claro. Sin marcas ni precios.
          </motion.p>
        </motion.div>
      </section>

      <section id={ANCHOR} aria-label="Comparativas" className="mx-auto max-w-7xl scroll-mt-20 px-6 pb-24">
        <div className="mb-10 md:mb-14">
          <UseChips activeSlug={comparison?.slug} anchor={ANCHOR} />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {comparison ? (
            <motion.div key={comparison.slug} {...swap} transition={{ duration: 0.4, ease: EASE }}>
              <ComparisonDetail comparison={comparison} />
            </motion.div>
          ) : (
            <motion.div key="all" {...swap} transition={{ duration: 0.4, ease: EASE }}>
              <motion.ul
                variants={grid}
                initial={reduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {COMPARISONS.map((item, index) => (
                  <motion.li key={item.slug} variants={gridItem}>
                    <ComparisonCard comparison={item} index={index} />
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  )
}
