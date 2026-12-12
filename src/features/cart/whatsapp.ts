import type { CartItem } from '../../types/cart'
import { formatPrice } from '../../lib/formatPrice'

export function buildOrderMessage(items: CartItem[], total: number): string {
  const lines = items.map(
    ({ product, quantity }) => `• ${quantity}x ${product.name} - ${formatPrice(product.price * quantity)}`,
  )

  return [
    '¡Hola! Quiero hacer el siguiente pedido:',
    '',
    ...lines,
    '',
    `Total: ${formatPrice(total)}`,
    '',
    'Nombre: ',
    'Comuna: ',
  ].join('\n')
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
