export type PostCategory = 'buying-guide' | 'tips' | 'comparison'

export type Post = {
  id: string
  title: string
  excerpt: string
  category: PostCategory
  readingMinutes: number
  /** ISO date (YYYY-MM-DD) */
  date: string
  image: string
  featured?: boolean
}

export const POST_CATEGORY_LABELS: Record<PostCategory, string> = {
  'buying-guide': 'Guía de compra',
  tips: 'Tips',
  comparison: 'Comparativa',
}
