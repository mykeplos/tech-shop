import type { CartItem } from '../../types/cart'
import type { Product } from '../../types/product'

import { MAX_ITEM_QUANTITY } from '../../../shared/catalog'

export const MAX_QUANTITY = MAX_ITEM_QUANTITY

export type CartAction =
  | { type: 'add'; product: Product; quantity?: number }
  | { type: 'remove'; productId: string }
  | { type: 'setQty'; productId: string; quantity: number }
  | { type: 'clear' }

const clampQuantity = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(0, Math.floor(quantity)))

export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const amount = action.quantity ?? 1
      const existing = items.find((item) => item.product.id === action.product.id)
      if (!existing) return [...items, { product: action.product, quantity: clampQuantity(amount) }]
      return items.map((item) =>
        item.product.id === action.product.id
          ? { ...item, quantity: clampQuantity(item.quantity + amount) }
          : item,
      )
    }
    case 'remove':
      return items.filter((item) => item.product.id !== action.productId)
    case 'setQty': {
      const quantity = clampQuantity(action.quantity)
      if (quantity === 0) return items.filter((item) => item.product.id !== action.productId)
      return items.map((item) => (item.product.id === action.productId ? { ...item, quantity } : item))
    }
    case 'clear':
      return []
  }
}
