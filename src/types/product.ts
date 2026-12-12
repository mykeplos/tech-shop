export type ProductCategory = 'laptops' | 'phones' | 'audio' | 'accessories'

export type Product = {
  id: string
  name: string
  category: ProductCategory
  /** Price in CLP */
  price: number
  /** Previous price in CLP, shown struck through */
  oldPrice?: number
  image: string
  badge?: string
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  laptops: 'Notebooks',
  phones: 'Celulares',
  audio: 'Audio',
  accessories: 'Accesorios',
}
