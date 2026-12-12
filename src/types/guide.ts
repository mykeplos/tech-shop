import type { PlaceholderIcon } from '../lib/placeholderImage'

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
