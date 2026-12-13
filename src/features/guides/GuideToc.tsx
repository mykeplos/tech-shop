import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { useActiveSection } from '../../hooks/useActiveSection'

export type GuideSection = {
  id: string
  label: string
}

type GuideTocProps = {
  sections: GuideSection[]
  orientation: 'vertical' | 'horizontal'
  className?: string
}

const SPRING = { type: 'spring', stiffness: 380, damping: 32 } as const

export function GuideToc({ sections, orientation, className }: GuideTocProps) {
  const reduceMotion = useReducedMotion()
  const active = useActiveSection(sections.map((section) => section.id))
  const vertical = orientation === 'vertical'
  const transition = reduceMotion ? { duration: 0 } : SPRING

  return (
    <nav aria-label="Índice de la guía" className={className}>
      {vertical && (
        <p className="mb-4 text-xs font-semibold font-mono tracking-[0.2em] text-bone/60 uppercase">En esta guía</p>
      )}
      <ul
        className={
          vertical
            ? 'flex flex-col border-l border-bone/10'
            : 'flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        }
      >
        {sections.map(({ id, label }) => {
          const current = active === id
          return (
            <li key={id} className="relative shrink-0">
              {current && (
                <motion.span
                  layoutId={`guide-toc-${orientation}`}
                  transition={transition}
                  className={
                    vertical
                      ? 'absolute inset-y-1 -left-px w-0.5 rounded-full bg-red shadow-[0_0_8px_var(--color-red)]'
                      : 'absolute inset-0 rounded-full bg-red shadow-[0_0_20px_-4px_rgba(179,38,30,0.6)]'
                  }
                />
              )}
              <Link
                to={{ hash: id }}
                aria-current={current ? 'location' : undefined}
                className={`relative block text-sm font-medium whitespace-nowrap transition-colors duration-300 ${
                  vertical
                    ? `py-2 pl-5 ${current ? 'text-bone' : 'text-bone/60 hover:text-bone'}`
                    : `flex min-h-11 items-center rounded-full border px-4 ${
                        current ? 'border-transparent text-bone' : 'border-bone/15 text-bone/60 hover:text-bone'
                      }`
                }`}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
