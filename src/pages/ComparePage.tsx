import { useParams } from 'react-router'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react'
import { ComparisonCard } from '../components/ui/ComparisonCard'
import { PageHero } from '../components/ui/PageHero'
import { COMPARISONS, findComparison } from '../data/comparisons'
import { ComparisonDetail } from '../features/compare/ComparisonDetail'
import { UseChips } from '../features/compare/UseChips'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { COMPARISON_USE_LABELS } from '../types/comparison'
import { NotFoundPage } from './NotFoundPage'

const ANCHOR = 'comparativa'
const EASE = [0.22, 1, 0.36, 1] as const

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
  const reduceMotion = useReducedMotion()
  useDocumentTitle(comparison ? `Comparar: ${COMPARISON_USE_LABELS[comparison.use]}` : 'Comparar por uso')

  if (slug && !comparison) return <NotFoundPage />

  // Swap between comparisons: transform/opacity only
  const swap = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -12 } }

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Inicio', href: '/' }, { label: 'Comparar por uso' }]}
        title={
          <>
            Comparar <span className="text-red-soft">por uso</span>
          </>
        }
        intro="Elige para qué lo vas a usar y te mostramos qué tipo de equipo conviene, con pros, contras y un veredicto claro."
      />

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
                {COMPARISONS.map((item) => (
                  <motion.li key={item.slug} variants={gridItem} className="h-full">
                    <ComparisonCard comparison={item} />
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
