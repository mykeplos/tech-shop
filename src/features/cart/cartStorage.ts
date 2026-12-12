import type { CartItem } from '../../types/cart'

const STORAGE_KEY = 'tech-shop:cart'

const isCartItem = (value: unknown): value is CartItem => {
  if (typeof value !== 'object' || value === null) return false
  const { product, quantity } = value as Record<string, unknown>
  return (
    typeof quantity === 'number' &&
    quantity > 0 &&
    typeof product === 'object' &&
    product !== null &&
    typeof (product as Record<string, unknown>).id === 'string' &&
    typeof (product as Record<string, unknown>).price === 'number'
  )
}

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isCartItem) : []
  } catch {
    return []
  }
}

export function saveCart(items: CartItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Storage full or unavailable: keep the in-memory cart only.
  }
}
