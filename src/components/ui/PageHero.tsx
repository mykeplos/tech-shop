import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { usePreloader } from '../../hooks/usePreloader'

type Crumb = {
  label: string
  /** Omit for the current page */
  href?: string
}

type PageHeroProps = {
  crumbs: Crumb[]
  title: ReactNode
  intro?: ReactNode
  /** Extra content below the intro */
  children?: ReactNode
}

const EASE = [0.22, 1, 0.36, 1] as const

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
}

/** Hero for inner pages: breadcrumb, big title and intro, no background decoration */
export function PageHero({ crumbs, title, intro, children }: PageHeroProps) {
  const { done } = usePreloader()
  const reduceMotion = useReducedMotion()

  return (
    <section className="pt-12 pb-12 md:pt-20 md:pb-16">
      <motion.div
        variants={container}
        initial={reduceMotion ? false : 'hidden'}
        animate={done ? 'visible' : 'hidden'}
        className="mx-auto max-w-7xl px-6"
      >
        <motion.nav variants={item} aria-label="Ruta" className="mb-4 text-xs font-semibold tracking-[0.3em] uppercase">
          <ol className="flex flex-wrap items-center gap-x-3">
            {crumbs.map((crumb, index) => (
              <li key={crumb.label} className="flex items-center gap-3">
                {index > 0 && (
                  <span aria-hidden="true" className="text-bone/30">
                    /
                  </span>
                )}
                {crumb.href ? (
                  <Link
                    to={crumb.href}
                    className="inline-flex min-h-11 items-center text-bone/60 transition-colors duration-300 hover:text-red"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-red-soft">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.h1
          variants={item}
          className="font-display text-5xl leading-[0.9] tracking-wide text-bone uppercase sm:text-7xl md:text-8xl"
        >
          {title}
        </motion.h1>

        {intro && (
          <motion.p variants={item} className="mt-6 max-w-2xl text-base text-bone/70 md:text-xl">
            {intro}
          </motion.p>
        )}

        {children && <motion.div variants={item}>{children}</motion.div>}
      </motion.div>
    </section>
  )
}
