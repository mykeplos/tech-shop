import { createContext, useCallback, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react'
import type { CartItem } from '../../types/cart'
import type { Product } from '../../types/product'
import { cartReducer } from './cartReducer'
import { loadCart, saveCart } from './cartStorage'

export type CartNotice = {
  /** Increments on every add, so repeated adds of the same product re-trigger UI feedback */
  id: number
  productName: string
}

export type CartContextValue = {
  items: CartItem[]
  count: number
  total: number
  isOpen: boolean
  notice: CartNotice | null
  add: (product: Product, quantity?: number) => void
  remove: (productId: string) => void
  setQty: (productId: string, quantity: number) => void
  clear: () => void
  open: () => void
  close: () => void
  dismissNotice: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

type CartProviderProps = {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)
  const [isOpen, setIsOpen] = useState(false)
  const [notice, setNotice] = useState<CartNotice | null>(null)
  const noticeId = useRef(0)

  useEffect(() => saveCart(items), [items])

  const add = useCallback((product: Product, quantity = 1) => {
    dispatch({ type: 'add', product, quantity })
    noticeId.current += 1
    setNotice({ id: noticeId.current, productName: product.name })
  }, [])
  const remove = useCallback((productId: string) => dispatch({ type: 'remove', productId }), [])
  const setQty = useCallback(
    (productId: string, quantity: number) => dispatch({ type: 'setQty', productId, quantity }),
    [],
  )
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const dismissNotice = useCallback(() => setNotice(null), [])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    return { items, count, total, isOpen, notice, add, remove, setQty, clear, open, close, dismissNotice }
  }, [items, isOpen, notice, add, remove, setQty, clear, open, close, dismissNotice])

  return <CartContext value={value}>{children}</CartContext>
}
