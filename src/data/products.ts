import { CATALOG } from '../../shared/catalog'
import { placeholderImage } from '../lib/placeholderImage'
import type { Product } from '../types/product'

export const PRODUCTS: Product[] = CATALOG.map((product) => ({
  ...product,
  image: `/products/${product.id}.webp`,
  fallbackImage: placeholderImage(product.category),
}))
