import type { ModelEntry } from '../data/models'
import { GUIDE_PROFILE_LABELS, type GuideProfileId, type ModelTier, type RecommendedModel } from '../types/guide'
import { formatClp } from './formatClp'
import { comparableMeasures } from './specValue'

export type Priority = 'precio' | 'bateria' | 'potencia' | 'portabilidad'

/** Max price in CLP; null means no limit */
export type Budget = number | null

export type RecommenderAnswers = {
  /** Equipment type (guide slug) */
  type: string
  use: GuideProfileId
  budget: Budget
  priority: Priority
}

export type PartialAnswers = Partial<RecommenderAnswers>

export type Recommendation = {
  entry: ModelEntry
  /** What it does well for these answers */
  reasons: string[]
  /** What it doesn't meet (use or budget); empty for matches */
  misses: string[]
}

export type RecommendResult = {
  /** Fit both budget and use */
  matches: Recommendation[]
  /** Closest ones, filling up to MAX_RESULTS */
  alternatives: Recommendation[]
}

export const MAX_RESULTS = 3

export const PRIORITIES: Priority[] = ['precio', 'bateria', 'potencia', 'portabilidad']

/** Guides that aren't an equipment type of their own */
export const NON_TYPE_GUIDES = ['sistemas-operativos']

/** Types whose models are spread over several guides */
const TYPE_GUIDES: Record<string, string[]> = { notebook: ['notebook', 'sistemas-operativos'] }

/** Types where the tier is a meaningful "power" signal */
const POWER_TYPES = ['notebook', 'pc-escritorio', 'celular', 'tablet', 'consola']

/** Types that aren't carried around */
const STATIONARY_TYPES = ['monitor', 'pc-escritorio']

const PROFILES = Object.keys(GUIDE_PROFILE_LABELS) as GuideProfileId[]
const TIER_POINTS: Record<ModelTier, number> = { entrada: 0, media: 1, alta: 2 }
const USE_POINTS = 3
const BUDGET_POINTS = 1
const MAX_PRIORITY_POINTS = 2
const BUDGET_STEP = 50_000

/** Models of an equipment type */
export function typeModels(type: string, models: ModelEntry[]): ModelEntry[] {
  const guides = TYPE_GUIDES[type] ?? [type]
  return models.filter((entry) => guides.some((slug) => entry.guideSlugs.includes(slug)))
}

/** Uses covered by at least one model of the type */
export function useOptions(type: string, models: ModelEntry[]): GuideProfileId[] {
  const candidates = typeModels(type, models)
  return PROFILES.filter((profile) => candidates.some(({ model }) => model.bestFor.includes(profile)))
}

/** Up to 3 caps from each tier's top price (rounded up to $50.000), plus "no limit" */
export function budgetOptions(type: string, models: ModelEntry[]): Budget[] {
  const topByTier = new Map<ModelTier, number>()
  for (const { model } of typeModels(type, models)) {
    topByTier.set(model.tier, Math.max(topByTier.get(model.tier) ?? 0, model.priceRangeCLP[1]))
  }
  const caps = [...new Set([...topByTier.values()].map((price) => Math.ceil(price / BUDGET_STEP) * BUDGET_STEP))]
  return [...caps.sort((a, b) => a - b).slice(0, 3), null]
}

/** Priorities that make sense and have data for the type */
export function priorityOptions(type: string, models: ModelEntry[]): Priority[] {
  const specs = typeModels(type, models).map(({ model }) => model.specs)
  return PRIORITIES.filter((priority) => {
    if (priority === 'potencia') return POWER_TYPES.includes(type)
    if (priority === 'bateria') return comparableMeasures('battery', specs.map((spec) => spec.battery)) !== null
    if (priority === 'portabilidad') {
      return !STATIONARY_TYPES.includes(type) && comparableMeasures('weight', specs.map((spec) => spec.weight)) !== null
    }
    return true
  })
}

type RawAnswers = { type: string | null; use: string | null; budget: string | null; priority: string | null }

/** Budget as written in the URL */
export const NO_BUDGET = 'sin-tope'

/** Valid answers, in order: stops at the first missing or invalid one */
export function validAnswers(raw: RawAnswers, types: string[], models: ModelEntry[]): PartialAnswers {
  const { type } = raw
  if (type === null || !types.includes(type)) return {}

  const use = useOptions(type, models).find((option) => option === raw.use)
  if (!use) return { type }

  const budget = budgetOptions(type, models).find((option) => String(option ?? NO_BUDGET) === raw.budget)
  if (budget === undefined) return { type, use }

  // A single option isn't a real choice: it's answered on its own
  const priorities = priorityOptions(type, models)
  const priority = priorities.length === 1 ? priorities[0] : priorities.find((option) => option === raw.priority)
  if (!priority) return { type, use, budget }

  return { type, use, budget, priority }
}

export function isComplete(answers: PartialAnswers): answers is RecommenderAnswers {
  return answers.priority !== undefined
}

type Evaluated = {
  entry: ModelEntry
  fitsUse: boolean
  /** CLP over budget at the range's lowest price; 0 if within */
  over: number
}

/**
 * Up to 3 models for the answers: first those that fit budget and use, then the closest ones.
 * Missing specs score 0 and are never mentioned.
 */
export function recommend(answers: RecommenderAnswers, models: ModelEntry[]): RecommendResult {
  const evaluated: Evaluated[] = typeModels(answers.type, models).map((entry) => {
    const [min] = entry.model.priceRangeCLP
    return {
      entry,
      fitsUse: entry.model.bestFor.includes(answers.use),
      over: answers.budget === null ? 0 : Math.max(0, min - answers.budget),
    }
  })

  const fitting = evaluated.filter((item) => item.fitsUse && item.over === 0)
  const others = evaluated.filter((item) => !(item.fitsUse && item.over === 0))

  const matches = score(fitting, answers)
    .sort((a, b) => b.points - a.points || midpoint(a.entry.model) - midpoint(b.entry.model))
    .slice(0, MAX_RESULTS)

  const alternatives = score(others, answers)
    .sort(
      (a, b) =>
        a.misses.length - b.misses.length ||
        a.over - b.over ||
        b.points - a.points ||
        midpoint(a.entry.model) - midpoint(b.entry.model),
    )
    .slice(0, MAX_RESULTS - matches.length)

  return {
    matches: withPriorityReasons(matches, answers.priority, 'de los que calzan'),
    alternatives: withPriorityReasons(alternatives, answers.priority, 'de estas alternativas'),
  }
}

type Scored = Recommendation & { points: number; over: number }

/** Points use every candidate of the group; comparative reasons are added later, among visible ones only */
function score(group: Evaluated[], answers: RecommenderAnswers): Scored[] {
  const priority = priorityPoints(
    group.map((item) => item.entry.model),
    answers.priority,
    '',
  )
  const useLabel = GUIDE_PROFILE_LABELS[answers.use]

  return group.map(({ entry, fitsUse, over }, index) => {
    const [min, max] = entry.model.priceRangeCLP
    const reasons: string[] = []
    const misses: string[] = []
    let points = priority.points[index]

    if (fitsUse) {
      points += USE_POINTS
      reasons.push(`Pensado para el perfil ${useLabel}`)
    } else {
      misses.push(`No está pensado para el perfil ${useLabel}`)
    }

    if (answers.budget === null || max <= answers.budget) points += BUDGET_POINTS
    if (answers.budget !== null) {
      if (over > 0) misses.push(`Se pasa de tu presupuesto por ${formatClp(over)}`)
      else if (max <= answers.budget) reasons.push(`Cabe en tu presupuesto: ${formatClp(min)} – ${formatClp(max)}`)
      else reasons.push(`Parte en ${formatClp(min)}, dentro de tu presupuesto`)
    }

    return { entry, reasons, misses, points, over }
  })
}

/** Adds the priority reason, worded only against the models shown in the same block */
function withPriorityReasons(visible: Scored[], priority: Priority, groupLabel: string): Recommendation[] {
  const { reasons } = priorityPoints(
    visible.map(({ entry }) => entry.model),
    priority,
    groupLabel,
  )
  return visible.map(({ entry, reasons: base, misses }, index) => {
    const extra = reasons[index]
    return { entry, reasons: extra ? [...base, extra] : base, misses }
  })
}

type PriorityScore = { points: number[]; reasons: (string | null)[] }

function priorityPoints(models: RecommendedModel[], priority: Priority, groupLabel: string): PriorityScore {
  const none: PriorityScore = { points: models.map(() => 0), reasons: models.map(() => null) }

  if (priority === 'potencia') {
    return {
      points: models.map((model) => TIER_POINTS[model.tier]),
      reasons: models.map((model) => (model.tier === 'alta' ? 'Es de gama alta' : null)),
    }
  }

  if (priority === 'precio') {
    const ranked = rankPoints(models.map(midpoint), 'lower')
    return {
      points: ranked.points,
      reasons: ranked.best.map((best) => (best ? `El más económico ${groupLabel}` : null)),
    }
  }

  const key = priority === 'bateria' ? 'battery' : 'weight'
  const values = models.map((model) => model.specs[key])
  const measured = comparableMeasures(key, values)

  // Fewer than 2 in the same unit: nothing to compare, so no points and only the plain value
  if (!measured) {
    const label = priority === 'bateria' ? 'Batería' : 'Peso'
    return {
      ...none,
      reasons: values.map((value) => {
        const own = comparableMeasures(key, [value], 1)?.measures[0]
        return own ? `${label}: ${own.text}` : null
      }),
    }
  }

  const ranked = rankPoints(
    measured.measures.map((item) => item?.value ?? null),
    measured.better,
  )
  const scope = measured.measures.some((item) => item === null) ? ' entre los que pudimos comparar' : ''
  return {
    points: ranked.points,
    reasons: ranked.best.map((best, index) => {
      const text = measured.measures[index]?.text
      if (!best || !text) return null
      if (priority === 'portabilidad') return `El más liviano${scope}: ${text}`
      if (measured.unit === 'h') {
        return `La que más dura${scope} según ${fromManufacturer(models[index]) ? 'el fabricante' : 'la fuente'}: ${text}`
      }
      return `La batería de mayor capacidad${scope}: ${text}`
    }),
  }
}

/**
 * 0–2 points by rank among the values present (missing → 0).
 * Needs 2+ distinct values; only the top one is marked best.
 */
function rankPoints(values: (number | null)[], better: 'higher' | 'lower'): { points: number[]; best: boolean[] } {
  const distinct = [...new Set(values.filter((value): value is number => value !== null))].sort((a, b) =>
    better === 'higher' ? b - a : a - b,
  )
  if (distinct.length < 2) return { points: values.map(() => 0), best: values.map(() => false) }
  const last = distinct.length - 1
  return {
    points: values.map((value) => (value === null ? 0 : MAX_PRIORITY_POINTS * (1 - distinct.indexOf(value) / last))),
    best: values.map((value) => value === distinct[0]),
  }
}

function midpoint(model: RecommendedModel): number {
  const [min, max] = model.priceRangeCLP
  return (min + max) / 2
}

/** True when a spec source is on the brand's own domain (e.g. psref.lenovo.com) */
function fromManufacturer(model: RecommendedModel): boolean {
  const brand = /[a-z]+/.exec(model.brand.toLowerCase())?.[0]
  if (!brand) return false
  return (model.specsSources ?? []).some((source) => {
    try {
      return new URL(source.url).hostname.split('.').some((label) => label.startsWith(brand))
    } catch {
      return false
    }
  })
}
