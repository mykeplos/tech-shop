import { useEffect, useId, useRef } from 'react'
import { Link } from 'react-router'
import { FallbackImage } from '../../components/ui/FallbackImage'
import { TextLink } from '../../components/ui/TextLink'
import { compareUrl } from '../../data/models'
import { formatClp } from '../../lib/formatClp'
import { placeholderImage } from '../../lib/placeholderImage'
import { whereToBuyUrl } from '../models/WhereToBuy'
import type { Recommendation, RecommendResult } from '../../lib/recommend'
import { MODEL_TIER_LABELS } from '../../types/guide'

type RecommendationListProps = {
  result: RecommendResult
  /** Answers in one line, e.g. "Notebook · Estudiante · Hasta $600.000 · Batería" */
  summary: string
  autoFocus: boolean
}

export function RecommendationList({ result, summary, autoFocus }: RecommendationListProps) {
  const titleId = useId()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { matches, alternatives } = result
  const shown = [...matches, ...alternatives]

  useEffect(() => {
    if (autoFocus) titleRef.current?.focus()
  }, [autoFocus])

  return (
    <section aria-labelledby={titleId} className="flex flex-col gap-10">
      <div>
        <h2
          id={titleId}
          ref={titleRef}
          tabIndex={-1}
          className="font-display text-4xl leading-none text-bone uppercase outline-none md:text-6xl"
        >
          Tu recomendación
        </h2>
        <p className="mt-4 font-mono text-sm text-bone/60">{summary}</p>
      </div>

      {matches.length > 0 ? (
        <ResultGrid items={matches} />
      ) : (
        <p className="rounded-card border border-red/40 bg-red/10 p-4 text-sm text-bone/85">
          Ninguno calza con todo lo que pediste; esto es lo más cercano.
        </p>
      )}

      {alternatives.length > 0 && (
        <div className="flex flex-col gap-6">
          <h3 className="text-2xl font-semibold text-bone">También podrías mirar</h3>
          <ResultGrid items={alternatives} />
        </div>
      )}

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
        {shown.length >= 2 && (
          <Link
            to={compareUrl(shown.map(({ entry }) => entry.model.id))}
            className="inline-flex min-h-11 items-center rounded-full bg-red px-6 py-3 text-sm font-semibold text-bone shadow-[0_0_20px_-4px_rgba(179,38,30,0.7)] transition-colors duration-300 hover:bg-red-600"
          >
            Comparar estos {shown.length}
          </Link>
        )}
        <TextLink href="/recomendador">Empezar de nuevo</TextLink>
      </div>
    </section>
  )
}

type ResultGridProps = {
  items: Recommendation[]
}

function ResultGrid({ items }: ResultGridProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.entry.model.id}>
          <ResultCard item={item} />
        </li>
      ))}
    </ul>
  )
}

type ResultCardProps = {
  item: Recommendation
}

function ResultCard({ item }: ResultCardProps) {
  const { entry, reasons, misses } = item
  const { model, guide } = entry
  const [min, max] = model.priceRangeCLP

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-bone/10 glass">
      <div className="aspect-[4/3] bg-charcoal-600">
        <FallbackImage
          src={model.image}
          fallbackSrc={placeholderImage(guide.icon)}
          alt={`${model.brand} ${model.model}`}
          loading="lazy"
          className="size-full object-cover"
          fallbackClassName="size-full object-contain p-10 opacity-80"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs font-mono tracking-[0.15em] text-bone/50 uppercase">
          {model.brand} · {MODEL_TIER_LABELS[model.tier]}
        </p>
        <h4 className="text-lg leading-tight font-semibold text-bone">{model.model}</h4>
        <p className="font-mono text-sm text-bone/70">
          {formatClp(min)} – {formatClp(max)}
        </p>
        <ul className="flex flex-col gap-1.5 text-sm">
          {reasons.map((reason) => (
            <li key={reason} className="flex gap-2 text-bone/85">
              <span aria-hidden="true" className="text-red-soft">
                ✓
              </span>
              {reason}
            </li>
          ))}
          {misses.map((miss) => (
            <li key={miss} className="flex gap-2 text-bone/60">
              <span aria-hidden="true">✕</span>
              {miss}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-x-5">
          <TextLink href={`/modelos/${model.id}`}>Ver ficha</TextLink>
          <TextLink href={whereToBuyUrl(model.id)}>Dónde comprar</TextLink>
        </div>
      </div>
    </article>
  )
}
