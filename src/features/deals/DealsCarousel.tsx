import { useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ProductCard } from '../../components/ui/ProductCard'
import type { Product } from '../../types/product'

type DealsCarouselProps = {
  products: Product[]
}

export function DealsCarousel({ products }: DealsCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-label="Más ofertas"
      className={`-mx-6 px-6 py-4 ${reduceMotion ? 'overflow-x-auto' : 'overflow-hidden'}`}
    >
      <motion.ul
        drag={reduceMotion ? false : 'x'}
        dragConstraints={viewportRef}
        dragElastic={0.12}
        dragTransition={{ power: 0.3, timeConstant: 300 }}
        className="flex w-max cursor-grab gap-6 active:cursor-grabbing"
      >
        {products.map((product) => (
          <li key={product.id} className="w-72 shrink-0">
            <ProductCard product={product} />
          </li>
        ))}
      </motion.ul>
    </div>
  )
}
