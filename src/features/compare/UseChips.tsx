import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { COMPARISONS } from '../../data/comparisons'
import { COMPARISON_USE_LABELS } from '../../types/comparison'

type UseChipsProps = {
  /** Selected comparison slug; undefined shows "Todos" as active */
  activeSlug?: string
  /** Anchor the links scroll to */
  anchor: string
}

type Chip = {
  key: string
  label: string
  href: string
  active: boolean
}

export function UseChips({ activeSlug, anchor }: UseChipsProps) {
  const reduceMotion = useReducedMotion()

  const chips: Chip[] = [
    { key: 'all', label: 'Todos', href: `/comparar#${anchor}`, active: !activeSlug },
    ...COMPARISONS.map((comparison) => ({
      key: comparison.slug,
      label: COMPARISON_USE_LABELS[comparison.use],
      href: `/comparar/${comparison.slug}#${anchor}`,
      active: comparison.slug === activeSlug,
    })),
  ]

  return (
    <nav aria-label="Elegir uso">
      <ul className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li key={chip.key}>
            <Link
              to={chip.href}
              aria-current={chip.active ? 'page' : undefined}
              className={`relative isolate flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors duration-300 ${
                chip.active
                  ? 'border-red text-bone'
                  : 'border-bone/15 text-bone/70 hover:border-red/60 hover:text-bone'
              }`}
            >
              {chip.active && (
                <motion.span
                  layoutId="use-chip-active"
                  aria-hidden="true"
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-red shadow-[0_0_20px_-4px_rgba(179,38,30,0.7)]"
                />
              )}
              {chip.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
