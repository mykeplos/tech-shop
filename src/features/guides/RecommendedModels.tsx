import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link, useSearchParams } from 'react-router'
import { FallbackImage } from '../../components/ui/FallbackImage'
import { MAX_COMPARE } from '../../data/models'
import { CompareBar } from '../models/CompareBar'
import { formatClp, formatDateEsCl } from '../../lib/formatClp'
import { KEEP_SCROLL_STATE } from '../../lib/keepScroll'
import { placeholderImage, type PlaceholderIcon } from '../../lib/placeholderImage'
import {
  GUIDE_PROFILE_LABELS,
  MODEL_TIER_LABELS,
  type GuideProfileId,
  type ModelTier,
  type RecommendedModel,
} from '../../types/guide'

type RecommendedModelsProps = {
  models: RecommendedModel[]
  pricesUpdatedAt: string
  icon: PlaceholderIcon
}

const EASE = [0.22, 1, 0.36, 1] as const
const TIERS = Object.keys(MODEL_TIER_LABELS) as ModelTier[]
const PROFILES = Object.keys(GUIDE_PROFILE_LABELS) as GuideProfileId[]
const COMPARE_PARAM = 'comparar'

export function RecommendedModels({ models, pricesUpdatedAt, icon }: RecommendedModelsProps) {
  const reduceMotion = useReducedMotion()
  const [tier, setTier] = useState<ModelTier | null>(null)
  const [profile, setProfile] = useState<GuideProfileId | null>(null)
  // Selection lives in `?comparar=a,b` so it survives going to the comparator and back
  const [searchParams, setSearchParams] = useSearchParams()
  const rawIds = [...new Set((searchParams.get(COMPARE_PARAM) ?? '').split(','))]
  const compareModels = rawIds.flatMap((id) => models.filter((model) => model.id === id)).slice(0, MAX_COMPARE)
  const compareIds = compareModels.map((model) => model.id)

  const setCompareIds = (next: string[]) =>
    setSearchParams(
      (current) => {
        const params = new URLSearchParams(current)
        if (next.length) params.set(COMPARE_PARAM, next.join(','))
        else params.delete(COMPARE_PARAM)
        return params
      },
      { replace: true, state: KEEP_SCROLL_STATE },
    )

  const toggleCompare = (id: string) =>
    setCompareIds(
      compareIds.includes(id)
        ? compareIds.filter((other) => other !== id)
        : compareIds.length < MAX_COMPARE
          ? [...compareIds, id]
          : compareIds,
    )
  const fallback = placeholderImage(icon)

  const visible = models.filter(
    (model) => (tier === null || model.tier === tier) && (profile === null || model.bestFor.includes(profile)),
  )

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <FilterGroup
          label="Gama"
          options={TIERS.map((id) => ({ id, label: MODEL_TIER_LABELS[id] }))}
          value={tier}
          onChange={setTier}
        />
        <FilterGroup
          label="Perfil"
          options={PROFILES.map((id) => ({ id, label: GUIDE_PROFILE_LABELS[id] }))}
          value={profile}
          onChange={setProfile}
        />
      </div>

      <p role="status" className="sr-only">
        {visible.length} modelos encontrados
      </p>

      {visible.length === 0 ? (
        <p className="rounded-card border border-bone/10 glass p-6 text-bone/70">
          No hay modelos para esa combinación. Prueba con otra gama o perfil.
        </p>
      ) : (
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((model) => (
              <motion.li
                key={model.id}
                layout={!reduceMotion}
                initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.35, ease: EASE } }}
                exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.96, transition: { duration: 0.2, ease: EASE } }}
              >
                <ModelCard
                  model={model}
                  fallback={fallback}
                  comparing={compareIds.includes(model.id)}
                  compareFull={compareIds.length >= MAX_COMPARE}
                  onToggleCompare={() => toggleCompare(model.id)}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <p className="text-sm text-bone/60">
        Precios referenciales al {formatDateEsCl(pricesUpdatedAt)}, pueden variar. Rangos vistos en retailers chilenos;
        las fichas técnicas están en las{' '}
        <a href="#fuentes" className="underline transition-colors duration-300 hover:text-bone">
          fuentes
        </a>
        .
      </p>

      <CompareBar
        selected={compareModels}
        onRemove={(id) => setCompareIds(compareIds.filter((other) => other !== id))}
        onClear={() => setCompareIds([])}
      />
    </div>
  )
}

type FilterOption<T extends string> = {
  id: T
  label: string
}

type FilterGroupProps<T extends string> = {
  label: string
  options: FilterOption<T>[]
  value: T | null
  onChange: (value: T | null) => void
}

function FilterGroup<T extends string>({ label, options, value, onChange }: FilterGroupProps<T>) {
  const all: FilterOption<T | 'all'>[] = [{ id: 'all', label: 'Todos' }, ...options]
  return (
    <div role="group" aria-label={`Filtrar por ${label.toLowerCase()}`} className="flex flex-wrap items-center gap-2">
      <span className="mr-2 w-14 text-xs font-semibold font-mono tracking-[0.15em] text-bone/60 uppercase">{label}</span>
      {all.map((option) => {
        const selected = option.id === 'all' ? value === null : option.id === value
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id === 'all' ? null : (option.id as T))}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-[border-color,color,background-color,box-shadow] duration-300 ${
              selected
                ? 'border-red bg-red text-bone shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]'
                : 'border-bone/15 text-bone/60 hover:border-red/60 hover:text-bone'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

type ModelCardProps = {
  model: RecommendedModel
  fallback: string
  comparing: boolean
  /** Comparison already has the max number of models */
  compareFull: boolean
  onToggleCompare: () => void
}

function ModelCard({ model, fallback, comparing, compareFull, onToggleCompare }: ModelCardProps) {
  const [min, max] = model.priceRangeCLP
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-bone/10 glass transition-[border-color] duration-300 hover:border-red/40">
      <div className="relative aspect-[4/3] bg-charcoal-600">
        <FallbackImage
          src={model.image}
          fallbackSrc={fallback}
          alt={`${model.brand} ${model.model}`}
          loading="lazy"
          className="size-full object-cover"
          fallbackClassName="size-full object-contain p-10 opacity-80"
        />
        <span className="absolute top-3 left-3 rounded-full border border-bone/20 bg-charcoal/80 px-3 py-1 text-xs font-semibold font-mono tracking-[0.15em] text-bone uppercase backdrop-blur-sm">
          Gama {MODEL_TIER_LABELS[model.tier].toLowerCase()}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <p className="text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">{model.brand}</p>
          <h3 className="mt-1 text-lg leading-tight font-semibold text-bone">
            <Link to={`/modelos/${model.id}`} className="transition-colors duration-300 hover:text-red-soft">
              {model.model}
            </Link>
          </h3>
        </div>

        <p className="font-mono text-base text-bone">
          {formatClp(min)} <span className="text-bone/40">–</span> {formatClp(max)}
        </p>

        <div className="mt-auto flex flex-col gap-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              to={`/modelos/${model.id}`}
              className="group inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-bone transition-colors duration-300 hover:text-red-soft"
            >
              Ver ficha
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <button
              type="button"
              aria-pressed={comparing}
              disabled={!comparing && compareFull}
              onClick={onToggleCompare}
              title={!comparing && compareFull ? `Máximo ${MAX_COMPARE} modelos` : undefined}
              className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-[border-color,color,background-color,box-shadow] duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                comparing
                  ? 'border-red bg-red text-bone shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]'
                  : 'border-bone/15 text-bone/70 enabled:hover:border-red/60 enabled:hover:text-bone'
              }`}
            >
              {comparing ? '✓ Comparando' : '+ Comparar'}
            </button>
          </div>
          {model.credit && (
            <p className="text-xs text-bone/40">
              Foto:{' '}
              <a href={model.credit.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-bone/70">
                {model.credit.author} / {model.credit.source}
              </a>
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
