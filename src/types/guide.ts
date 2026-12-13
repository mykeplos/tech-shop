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

/** Light guide fields used by home cards (see data/guideCards.ts) */
export type GuideCardData = {
  slug: string
  name: string
  icon: PlaceholderIcon
  summary: string
}

export type Guide = GuideCardData & {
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
  /** Verified specs only; unknown values are left out */
  specs: ModelSpecs
  /** Why we recommend it, in plain words */
  why: string
  /** Spec sheets backing `specs` (official or recognized reviews); listed in the guide sources */
  specsSources?: GuideSource[]
}

export type ModelSpecKey =
  | 'cpu'
  | 'gpu'
  | 'ram'
  | 'storage'
  | 'display'
  | 'refreshRate'
  | 'battery'
  | 'weight'
  | 'format'
  | 'audio'
  | 'noiseCancelling'
  | 'codecs'
  | 'ports'
  | 'connectivity'
  | 'durability'
  | 'os'

export type ModelSpecs = Partial<Record<ModelSpecKey, string>>

export const MODEL_SPEC_LABELS: Record<ModelSpecKey, string> = {
  cpu: 'Procesador',
  gpu: 'Gráficos',
  ram: 'RAM',
  storage: 'Almacenamiento',
  display: 'Pantalla',
  refreshRate: 'Tasa de refresco',
  battery: 'Batería',
  weight: 'Peso',
  format: 'Formato',
  audio: 'Sonido',
  noiseCancelling: 'Cancelación de ruido',
  codecs: 'Códecs',
  ports: 'Puertos',
  connectivity: 'Conectividad',
  durability: 'Resistencia',
  os: 'Sistema operativo',
}

/** Spec groups, in display order */
export const MODEL_SPEC_GROUPS: { label: string; keys: ModelSpecKey[] }[] = [
  { label: 'Rendimiento', keys: ['cpu', 'gpu', 'ram', 'storage'] },
  { label: 'Pantalla', keys: ['display', 'refreshRate'] },
  { label: 'Batería y peso', keys: ['battery', 'weight'] },
  { label: 'Sonido', keys: ['format', 'audio', 'noiseCancelling', 'codecs'] },
  { label: 'Conexiones', keys: ['ports', 'connectivity'] },
  { label: 'Sistema y resistencia', keys: ['os', 'durability'] },
]

export const MODEL_TIER_LABELS: Record<ModelTier, string> = {
  entrada: 'Entrada',
  media: 'Media',
  alta: 'Alta',
}
