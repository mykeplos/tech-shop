import { motion, useReducedMotion } from 'motion/react'
import { useCart } from '../../features/cart/useCart'
import { formatPrice } from '../../lib/formatPrice'
import { CATEGORY_LABELS, type Product } from '../../types/product'

type ProductCardProps = {
  product: Product
}

const EASE = [0.22, 1, 0.36, 1] as const

export function ProductCard({ product }: ProductCardProps) {
  const reduceMotion = useReducedMotion()
  const { add } = useCart()
  const { name, category, price, oldPrice, image, badge } = product

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-bone/10 bg-charcoal-600/70 transition-[border-color,box-shadow] duration-300 hover:border-red/60 hover:shadow-[0_0_32px_-8px_rgba(179,38,30,0.55)]"
    >
      {badge && (
        <span className="absolute top-4 left-4 z-10 rounded-full bg-red px-3 py-1 text-xs font-semibold tracking-wide text-bone uppercase">
          {badge}
        </span>
      )}

      <div className="aspect-[300/260] bg-charcoal-700/60">
        <img src={image} alt={name} loading="lazy" className="size-full object-contain p-4" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs font-semibold tracking-[0.2em] text-bone/50 uppercase">
          {CATEGORY_LABELS[category]}
        </p>
        <h3 className="text-lg leading-tight font-semibold text-bone">{name}</h3>

        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-xl font-bold text-bone">{formatPrice(price)}</span>
          {oldPrice && (
            <span className="text-sm text-bone/40 line-through">{formatPrice(oldPrice)}</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => add(product)}
          className="mt-2 rounded-full border border-red bg-red/10 px-5 py-2.5 text-sm font-semibold tracking-wide text-bone uppercase transition-colors duration-300 hover:bg-red"
        >
          Agregar
        </button>
      </div>
    </motion.article>
  )
}
