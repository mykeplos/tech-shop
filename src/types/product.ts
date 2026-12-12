import type { CatalogProduct, ProductCategory } from '../../shared/catalog'

export type { ProductCategory }

export type Product = CatalogProduct & {
  image: string
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  laptops: 'Notebooks',
  phones: 'Celulares',
  audio: 'Audio',
  accessories: 'Accesorios',
}
