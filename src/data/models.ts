import type { Guide, RecommendedModel } from '../types/guide'
import { GUIDES } from './guides'

/** A model with the guides that recommend it; `guide` is the main one */
export type ModelEntry = {
  model: RecommendedModel
  guide: Guide
  guideSlugs: string[]
}

function buildIndex(): ModelEntry[] {
  const byId = new Map<string, ModelEntry>()
  for (const guide of GUIDES) {
    for (const model of guide.models) {
      const existing = byId.get(model.id)
      if (existing) existing.guideSlugs.push(guide.slug)
      else byId.set(model.id, { model, guide, guideSlugs: [guide.slug] })
    }
  }
  return [...byId.values()]
}

/** Every recommended model, once, in guide order */
export const MODELS: ModelEntry[] = buildIndex()

export function findModel(id: string | undefined): ModelEntry | undefined {
  return MODELS.find((entry) => entry.model.id === id)
}

/** Guides that have models, for type filters */
export const MODEL_TYPES = GUIDES.filter((guide) => guide.models.length > 0).map((guide) => ({
  slug: guide.slug,
  name: guide.name,
}))

/** Max models in the comparator */
export const MAX_COMPARE = 3

/** Comparator URL for the given model ids */
export function compareUrl(ids: string[]): string {
  return ids.length ? `/comparar-modelos?ids=${ids.join(',')}` : '/comparar-modelos'
}
