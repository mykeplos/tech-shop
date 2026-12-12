import type { PlaceholderIcon } from '../lib/placeholderImage'

export type ComparisonUseId = 'study' | 'office' | 'gaming' | 'creator' | 'travel' | 'basic'

export type ComparisonCriterion = 'portability' | 'power' | 'comfort' | 'battery' | 'ease'

/** Attribution for a real photo */
export type PhotoCredit = {
  author: string
  source: string
  url: string
}

export type ComparisonOption = {
  /** Unique id; also the photo file name: /compare/{id}.webp */
  id: string
  name: string
  /** Used for the fallback image when the photo is missing */
  icon: PlaceholderIcon
  /** null until a real photo is added */
  credit: PhotoCredit | null
  forWho: string
  pros: string[]
  cons: string[]
  idealProfile: string
  /** 1–5 per criterion */
  scores: Record<ComparisonCriterion, number>
  /** Related guide (/guias/:slug) */
  guideSlug?: string
}

export type Comparison = {
  slug: string
  use: ComparisonUseId
  summary: string
  options: ComparisonOption[]
  recommendedId: string
  verdict: string
}

export const COMPARISON_USE_LABELS: Record<ComparisonUseId, string> = {
  study: 'Estudiar',
  office: 'Oficina',
  gaming: 'Gaming',
  creator: 'Crear contenido',
  travel: 'Viajar',
  basic: 'Uso básico / adultos mayores',
}

export const COMPARISON_CRITERIA: { id: ComparisonCriterion; label: string }[] = [
  { id: 'portability', label: 'Portabilidad' },
  { id: 'power', label: 'Potencia' },
  { id: 'comfort', label: 'Comodidad' },
  { id: 'battery', label: 'Autonomía' },
  { id: 'ease', label: 'Facilidad de uso' },
]
