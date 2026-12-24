import type { RecommendedModel } from '../types/guide'

/** A Chilean retailer we link to; we only open its search, never show its price or stock */
export type Store = {
  name: string
  /** Guide slugs whose models it sells */
  types: string[]
  /** Search URL for a query (already plain text, not encoded) */
  searchUrl: (query: string) => string
}

/** Device guides; "sistemas-operativos" lists notebooks too */
const ALL_TYPES = [
  'notebook',
  'sistemas-operativos',
  'celular',
  'tablet',
  'audifonos',
  'monitor',
  'smartwatch',
  'pc-escritorio',
  'consola',
  'parlantes',
]

/** Lowercase, no accents, words joined by "-" (MercadoLibre listing format) */
function slug(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/*
 * Search formats checked on 2026-12-24 (direct fetch or indexed search pages).
 * PC Factory is left out: its search page renders client-side and couldn't be verified.
 */
export const STORES: Store[] = [
  {
    name: 'Falabella',
    types: ALL_TYPES,
    searchUrl: (query) => `https://www.falabella.com/falabella-cl/search?Ntt=${encodeURIComponent(query)}`,
  },
  {
    name: 'Paris',
    types: ALL_TYPES,
    searchUrl: (query) => `https://www.paris.cl/search?q=${encodeURIComponent(query)}`,
  },
  {
    name: 'Ripley',
    types: ALL_TYPES,
    searchUrl: (query) => `https://simple.ripley.cl/search/${encodeURIComponent(query)}`,
  },
  {
    name: 'MercadoLibre',
    types: ALL_TYPES,
    searchUrl: (query) => `https://listado.mercadolibre.cl/${encodeURIComponent(slug(query))}`,
  },
]

/** Brand + model without configuration notes or inch marks: "Apple MacBook Air 13 M4" */
export function storeQuery(model: RecommendedModel): string {
  const strip = (text: string) => text.replace(/\s*\([^)]*\)/g, '').replace(/["”]/g, '')
  return `${strip(model.brand)} ${strip(model.model)}`.replace(/\s+/g, ' ').trim()
}

/** Stores that sell any of the given guide types */
export function storesFor(guideSlugs: string[]): Store[] {
  return STORES.filter((store) => store.types.some((type) => guideSlugs.includes(type)))
}
