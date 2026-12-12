import { useRef, type MouseEvent, type PointerEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ProductCard } from '../../components/ui/ProductCard'
import type { Product } from '../../types/product'

type DealsCarouselProps = {
  products: Product[]
}

/** Pointer travel (px) above which a press counts as a drag, not a click */
const DRAG_THRESHOLD = 5

export function DealsCarousel({ products }: DealsCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const pressStart = useRef<{ x: number; y: number } | null>(null)
  const reduceMotion = useReducedMotion()

  function handlePointerDown(event: PointerEvent<HTMLUListElement>) {
    pressStart.current = { x: event.clientX, y: event.clientY }
  }

  // Capture phase: swallow clicks (e.g. "Agregar") that end a drag
  function handleClickCapture(event: MouseEvent<HTMLUListElement>) {
    const start = pressStart.current
    pressStart.current = null
    // detail === 0: keyboard-triggered click, never a drag
    if (!start || event.detail === 0) return
    const distance = Math.hypot(event.clientX - start.x, event.clientY - start.y)
    if (distance > DRAG_THRESHOLD) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-label="Más ofertas"
      className={`-mx-6 px-6 py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] ${
        reduceMotion ? 'overflow-x-auto' : 'overflow-hidden'
      }`}
    >
      <motion.ul
        drag={reduceMotion ? false : 'x'}
        dragConstraints={viewportRef}
        dragElastic={0.12}
        dragTransition={{ power: 0.3, timeConstant: 300 }}
        onPointerDown={handlePointerDown}
        onClickCapture={handleClickCapture}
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
