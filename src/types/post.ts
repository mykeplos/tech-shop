export type PostCategory = 'buying-guide' | 'tips' | 'comparison'

export type Post = {
  id: string
  title: string
  excerpt: string
  category: PostCategory
  readingMinutes: number
  /** ISO date (YYYY-MM-DD) */
  date: string
  /** Public path (/posts/{id}.webp); may not exist */
  image: string
  /** Used when `image` fails to load */
  fallbackImage: string
  /** Internal route the card links to (e.g. /guias/notebook); without it the card shows "Próximamente" */
  href?: string
  featured?: boolean
}

export const POST_CATEGORY_LABELS: Record<PostCategory, string> = {
  'buying-guide': 'Guía de compra',
  tips: 'Tips',
  comparison: 'Comparativa',
}
