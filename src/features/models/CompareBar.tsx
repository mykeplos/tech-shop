import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { compareUrl, MAX_COMPARE } from '../../data/models'
import type { RecommendedModel } from '../../types/guide'

type CompareBarProps = {
  selected: RecommendedModel[]
  onRemove: (id: string) => void
  onClear: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const

/** Floating bar with the models picked for comparison */
export function CompareBar({ selected, onRemove, onClear }: CompareBarProps) {
  const reduceMotion = useReducedMotion()
  const canCompare = selected.length >= 2
  const offset = reduceMotion ? 0 : 32

  return createPortal(
    <AnimatePresence>
      {selected.length > 0 && (
        <motion.aside
          aria-label="Modelos para comparar"
          initial={{ opacity: 0, y: offset }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: offset }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-4xl rounded-card border border-bone/15 bg-charcoal/90 p-3 shadow-[0_0_40px_-12px_rgba(179,38,30,0.6)] backdrop-blur-md md:bottom-6 md:p-4"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <ul className="flex min-w-0 flex-1 flex-wrap gap-2">
              {selected.map((model) => (
                <li
                  key={model.id}
                  className="flex max-w-full items-center gap-1 rounded-full border border-bone/15 pl-4 text-sm text-bone"
                >
                  <span className="truncate">{model.model}</span>
                  <button
                    type="button"
                    onClick={() => onRemove(model.id)}
                    aria-label={`Quitar ${model.model}`}
                    className="grid size-11 shrink-0 place-items-center rounded-full text-bone/60 transition-colors duration-300 hover:bg-red hover:text-bone"
                  >
                    ×
                  </button>
                </li>
              ))}
              <li className="self-center px-1 font-mono text-xs text-bone/50">
                {selected.length}/{MAX_COMPARE}
              </li>
            </ul>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onClear}
                className="min-h-11 rounded-full px-4 text-sm font-semibold text-bone/60 transition-colors duration-300 hover:text-bone"
              >
                Limpiar
              </button>
              {canCompare ? (
                <Link
                  to={compareUrl(selected.map((model) => model.id))}
                  className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-red px-5 text-center text-sm font-semibold text-bone shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)] transition-colors duration-300 hover:bg-red-600 md:flex-none"
                >
                  Comparar ({selected.length})
                </Link>
              ) : (
                <span className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-bone/15 px-5 text-center text-sm text-bone/50 md:flex-none">
                  Elige al menos 2
                </span>
              )}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>,
    document.body,
  )
}
