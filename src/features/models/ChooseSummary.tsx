import { Link } from 'react-router'
import type { ModelEntry } from '../../data/models'
import { formatClp } from '../../lib/formatClp'
import { GUIDE_PROFILE_LABELS, type GuideProfileId, type ModelTier, type RecommendedModel } from '../../types/guide'

type ChooseSummaryProps = {
  entries: ModelEntry[]
}

type Pick = {
  profile: GuideProfileId
  model: RecommendedModel
  reason: string
}

const TIER_RANK: Record<ModelTier, number> = { entrada: 0, media: 1, alta: 2 }
const PROFILES = Object.keys(GUIDE_PROFILE_LABELS) as GuideProfileId[]

const byPrice = (a: RecommendedModel, b: RecommendedModel) => a.priceRangeCLP[0] - b.priceRangeCLP[0]
const byTierThenPrice = (a: RecommendedModel, b: RecommendedModel) => TIER_RANK[b.tier] - TIER_RANK[a.tier] || byPrice(a, b)

/** Student and basic use: cheapest that fits. Office: cheapest from mid tier up. Gamer and creator: highest tier. */
function pickFor(profile: GuideProfileId, models: RecommendedModel[]): Pick | null {
  const fits = models.filter((model) => model.bestFor.includes(profile))
  if (fits.length === 0) return null
  if (profile === 'gamer' || profile === 'creator') {
    return { profile, model: [...fits].sort(byTierThenPrice)[0], reason: 'Más potencia y mejor gama para exigirle.' }
  }
  if (profile === 'office') {
    const solid = fits.filter((model) => TIER_RANK[model.tier] >= TIER_RANK.media)
    const model = [...(solid.length ? solid : fits)].sort(byPrice)[0]
    return { profile, model, reason: 'Buen equilibrio entre precio y rendimiento para trabajar a diario.' }
  }
  return { profile, model: [...fits].sort(byPrice)[0], reason: 'El más económico que cumple bien para este uso.' }
}

export function ChooseSummary({ entries }: ChooseSummaryProps) {
  const models = entries.map((entry) => entry.model)
  const picks = PROFILES.map((profile) => pickFor(profile, models)).filter((pick): pick is Pick => pick !== null)
  const uncovered = PROFILES.filter((profile) => !picks.some((pick) => pick.profile === profile))
  const cheapest = [...models].sort(byPrice)[0]
  const top = [...models].sort(byTierThenPrice)[0]
  const mixedTypes = new Set(entries.map((entry) => entry.guide.slug)).size > 1

  return (
    <div className="flex flex-col gap-6">
      {mixedTypes && (
        <p className="rounded-card border border-red/40 bg-red/10 p-4 text-sm text-bone/85">
          Estás comparando equipos de tipos distintos: sirve como referencia, pero cada uno resuelve una necesidad diferente.
        </p>
      )}

      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {picks.map((pick) => (
          <li key={pick.profile} className="flex flex-col gap-2 rounded-card border border-bone/10 glass p-5">
            <p className="text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">
              {GUIDE_PROFILE_LABELS[pick.profile]}
            </p>
            <Link
              to={`/modelos/${pick.model.id}`}
              className="text-lg leading-tight font-semibold text-bone transition-colors duration-300 hover:text-red-soft"
            >
              {pick.model.brand} {pick.model.model}
            </Link>
            <p className="text-sm text-bone/65">{pick.reason}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-4 md:grid-cols-2">
        <p className="rounded-card border border-bone/10 glass p-5 text-bone/80">
          <span className="mb-1 block text-xs font-semibold font-mono tracking-[0.2em] text-bone/50 uppercase">
            Si manda el presupuesto
          </span>
          <strong className="font-semibold text-bone">
            {cheapest.brand} {cheapest.model}
          </strong>
          , desde {formatClp(cheapest.priceRangeCLP[0])}.
        </p>
        <p className="rounded-card border border-bone/10 glass p-5 text-bone/80">
          <span className="mb-1 block text-xs font-semibold font-mono tracking-[0.2em] text-bone/50 uppercase">
            Si quieres lo mejor
          </span>
          <strong className="font-semibold text-bone">
            {top.brand} {top.model}
          </strong>
          , el de gama más alta de los elegidos.
        </p>
      </div>

      {uncovered.length > 0 && (
        <p className="text-sm text-bone/50">
          Ninguno de estos está pensado para:{' '}
          {uncovered.map((profile) => GUIDE_PROFILE_LABELS[profile].toLowerCase()).join(', ')}.
        </p>
      )}
    </div>
  )
}
