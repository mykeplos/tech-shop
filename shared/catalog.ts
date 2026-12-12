// Single source of truth for product data and prices.
// Used by the frontend (display) and the server (checkout pricing).
// Keep this file dependency-free so both builds can import it.

export type ProductCategory = 'laptops' | 'phones' | 'audio' | 'accessories'

export type CatalogProduct = {
  id: string
  name: string
  category: ProductCategory
  /** Price in CLP */
  price: number
  /** Previous price in CLP, shown struck through */
  oldPrice?: number
  badge?: string
}

export const CATALOG: readonly CatalogProduct[] = [
  { id: 'nb-aero-14', name: 'Notebook Aero 14 Pro', category: 'laptops', price: 1_149_990, oldPrice: 1_299_990, badge: '-12%' },
  { id: 'nb-studio-16', name: 'Notebook Studio 16', category: 'laptops', price: 1_689_990, badge: 'Nuevo' },
  { id: 'ph-nova-x', name: 'Smartphone Nova X', category: 'phones', price: 899_990, oldPrice: 999_990, badge: '-10%' },
  { id: 'ph-lite-5', name: 'Smartphone Lite 5', category: 'phones', price: 329_990 },
  { id: 'au-pulse-anc', name: 'Audífonos Pulse ANC', category: 'audio', price: 189_990, oldPrice: 229_990, badge: 'Oferta' },
  { id: 'au-buds-pro', name: 'Buds Pro inalámbricos', category: 'audio', price: 129_990 },
  { id: 'ac-charger-65', name: 'Cargador GaN 65W', category: 'accessories', price: 39_990, badge: 'Top ventas' },
  { id: 'ac-mouse-air', name: 'Mouse Air inalámbrico', category: 'accessories', price: 34_990, oldPrice: 44_990 },
  { id: 'nb-swift-13', name: 'Notebook Swift 13', category: 'laptops', price: 749_990, oldPrice: 899_990, badge: '-17%' },
  { id: 'au-sound-go', name: 'Parlante Sound Go', category: 'audio', price: 59_990, oldPrice: 79_990, badge: '-25%' },
  { id: 'ac-keys-k2', name: 'Teclado mecánico K2', category: 'accessories', price: 69_990, oldPrice: 84_990, badge: 'Oferta' },
]

export const MAX_ITEM_QUANTITY = 99
