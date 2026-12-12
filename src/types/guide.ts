import type { PlaceholderIcon } from '../lib/placeholderImage'
import type { PhotoCredit } from './comparison'

export type GuideProfileId = 'student' | 'office' | 'gamer' | 'creator' | 'basic'

/** A key spec explained in plain words */
export type GuideSpec = {
  name: string
  /** What it is */
  what: string
  /** How much is enough */
  enough: string
}

export type GuideProfile = {
  id: GuideProfileId
  specs: { label: string; value: string }[]
  why: string
}

/** Title + explanation; used for common mistakes and myths */
export type GuideNote = {
  title: string
  body: string
}

export type Guide = {
  slug: string
  name: string
  icon: PlaceholderIcon
  summary: string
  uses: string[]
  specs: GuideSpec[]
  profiles: GuideProfile[]
  mistakes: GuideNote[]
  myths: GuideNote[]
  /** External references backing the guide */
  sources: GuideSource[]
  /** Recommended models, at least one per tier */
  models: RecommendedModel[]
  /** ISO date (YYYY-MM-DD) when prices were checked */
  pricesUpdatedAt: string
}

export type GuideSource = {
  label: string
  url: string
}

export const GUIDE_PROFILE_LABELS: Record<GuideProfileId, string> = {
  student: 'Estudiante',
  office: 'Oficina',
  gamer: 'Gamer',
  creator: 'Creador',
  basic: 'Uso básico',
}

export type ModelTier = 'entrada' | 'media' | 'alta'

/** A real, currently sold model with a reference price range in Chile */
export type RecommendedModel = {
  /** Unique id; also the photo file name: /models/{id}.webp */
  id: string
  brand: string
  model: string
  tier: ModelTier
  /** Reference range in CLP seen at Chilean retailers: [min, max] */
  priceRangeCLP: [number, number]
  bestFor: GuideProfileId[]
  highlights: string[]
  /** Public path (/models/{id}.webp); may not exist yet */
  image: string
  /** null until a real photo is added */
  credit: PhotoCredit | null
  /** External price search (Solotodo) */
  searchUrl: string
}

export const MODEL_TIER_LABELS: Record<ModelTier, string> = {
  entrada: 'Entrada',
  media: 'Media',
  alta: 'Alta',
}
