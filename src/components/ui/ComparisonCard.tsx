import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { comparisonTitle, recommendedOption } from '../../data/comparisons'
import { COMPARISON_USE_LABELS, type Comparison } from '../../types/comparison'

type ComparisonCardProps = {
  comparison: Comparison
  index: number
}

const EASE = [0.22, 1, 0.36, 1] as const

export function ComparisonCard({ comparison, index }: ComparisonCardProps) {
  const reduceMotion = useReducedMotion()
  const recommended = recommendedOption(comparison)

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="group relative h-full rounded-card"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] border border-red-soft/60 opacity-0 shadow-[0_0_36px_-8px_rgba(179,38,30,0.6)] transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100"
      />
      <div className="flex h-full flex-col gap-4 rounded-[inherit] border border-bone/10 glass p-6">
        <p className="flex items-center justify-between font-mono text-xs font-medium tracking-[0.15em] text-red-soft uppercase">
          Comparativa
          <span className="font-display text-3xl leading-none tracking-normal text-bone/10">
            {String(index + 1).padStart(2, '0')}
          </span>
        </p>
        <h3 className="text-2xl leading-tight font-semibold text-bone">
          <Link
            to={`/comparar/${comparison.slug}`}
            className="after:absolute after:inset-0 after:z-20 focus-visible:outline-none"
          >
            {COMPARISON_USE_LABELS[comparison.use]}
          </Link>
        </h3>
        <p className="text-base font-semibold text-bone/80">{comparisonTitle(comparison)}</p>
        <p className="max-w-prose text-base leading-body text-bone/70">{comparison.summary}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          {recommended && (
            <span className="flex items-center gap-2 text-sm text-bone/70">
              <span aria-hidden="true" className="size-2 rounded-full bg-red shadow-[0_0_8px_var(--color-red)]" />
              Recomendado: <span className="font-semibold text-bone">{recommended.name}</span>
            </span>
          )}
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className="size-4 shrink-0 fill-none stroke-red stroke-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1.5"
          >
            <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </motion.article>
  )
}
