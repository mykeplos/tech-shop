import type { CatalogProduct, ProductCategory } from '../../shared/catalog'

export type { ProductCategory }

export type Product = CatalogProduct & {
  /** Public path (/products/{id}.webp); may not exist */
  image: string
  /** Used when `image` fails to load */
  fallbackImage: string
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  laptops: 'Notebooks',
  phones: 'Celulares',
  audio: 'Audio',
  accessories: 'Accesorios',
}
