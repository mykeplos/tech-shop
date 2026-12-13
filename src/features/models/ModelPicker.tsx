import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { FallbackImage } from '../../components/ui/FallbackImage'
import { MODEL_TYPES, MODELS } from '../../data/models'
import { formatClp } from '../../lib/formatClp'
import { placeholderImage } from '../../lib/placeholderImage'
import { MODEL_TIER_LABELS } from '../../types/guide'

type ModelPickerProps = {
  selectedIds: string[]
  /** Initial type filter (guide slug) */
  initialType: string | null
  onAdd: (id: string) => void
}

const EASE = [0.22, 1, 0.36, 1] as const

/** Lowercase without accents, for forgiving search */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

export function ModelPicker({ selectedIds, initialType, onAdd }: ModelPickerProps) {
  const reduceMotion = useReducedMotion()
  const searchId = useId()
  const [query, setQuery] = useState('')
  const [type, setType] = useState<string | null>(initialType)

  const terms = normalize(query).split(/\s+/).filter(Boolean)
  const results = MODELS.filter(({ model, guide, guideSlugs }) => {
    if (selectedIds.includes(model.id)) return false
    if (type !== null && !guideSlugs.includes(type)) return false
    const haystack = normalize(`${model.brand} ${model.model} ${guide.name}`)
    return terms.every((term) => haystack.includes(term))
  })

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor={searchId} className="text-xs font-semibold font-mono tracking-[0.15em] text-bone/60 uppercase">
          Buscar modelo
        </label>
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ej: MacBook, Samsung, audífonos…"
          className="w-full rounded-full border border-bone/15 bg-charcoal-600 px-5 py-3 text-bone placeholder:text-bone/35 transition-[border-color] duration-300 focus:border-red focus:outline-none"
        />
      </div>

      <div role="group" aria-label="Filtrar por tipo" className="flex flex-wrap gap-2">
        {[{ slug: null, name: 'Todos' }, ...MODEL_TYPES].map((option) => {
          const selected = option.slug === type
          return (
            <button
              key={option.slug ?? 'all'}
              type="button"
              aria-pressed={selected}
              onClick={() => setType(option.slug)}
              className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-[border-color,color,background-color,box-shadow] duration-300 ${
                selected
                  ? 'border-red bg-red text-bone shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]'
                  : 'border-bone/15 text-bone/60 hover:border-red/60 hover:text-bone'
              }`}
            >
              {option.name}
            </button>
          )
        })}
      </div>

      <p role="status" className="sr-only">
        {results.length} modelos disponibles
      </p>

      {results.length === 0 ? (
        <p className="rounded-card border border-bone/10 glass p-5 text-bone/70">
          No encontramos modelos con esa búsqueda. Prueba otro nombre o tipo.
        </p>
      ) : (
        <ul className="grid max-h-[28rem] gap-3 overflow-y-auto overscroll-contain pr-1 sm:grid-cols-2 lg:grid-cols-3" data-lenis-prevent>
          <AnimatePresence initial={false} mode="popLayout">
            {results.map(({ model, guide }) => (
              <motion.li
                key={model.id}
                layout={!reduceMotion}
                initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.3, ease: EASE } }}
                exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.96, transition: { duration: 0.15, ease: EASE } }}
              >
                <button
                  type="button"
                  onClick={() => onAdd(model.id)}
                  className="group flex w-full items-center gap-3 rounded-card border border-bone/10 glass p-3 text-left transition-[border-color] duration-300 hover:border-red/50"
                >
                  <span className="size-16 shrink-0 overflow-hidden rounded-lg bg-charcoal-600">
                    <FallbackImage
                      src={model.image}
                      fallbackSrc={placeholderImage(guide.icon)}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover"
                      fallbackClassName="size-full object-contain p-2 opacity-80"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-mono tracking-[0.15em] text-bone/50 uppercase">
                      {guide.name} · {MODEL_TIER_LABELS[model.tier]}
                    </span>
                    <span className="block truncate font-semibold text-bone">
                      {model.brand} {model.model}
                    </span>
                    <span className="block font-mono text-xs text-bone/60">desde {formatClp(model.priceRangeCLP[0])}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full border border-bone/15 text-bone/70 transition-[border-color,color,transform] duration-300 group-hover:scale-110 group-hover:border-red group-hover:text-bone"
                  >
                    +
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  )
}
