import { AnimatedCounter } from '../../../components/ui/AnimatedCounter'
import { FallbackImage } from '../../../components/ui/FallbackImage'
import { MagneticButton } from '../../../components/ui/MagneticButton'
import { ParallaxWord } from '../../../components/ui/ParallaxWord'
import { Reveal } from '../../../components/ui/Reveal'
import { PRODUCTS } from '../../../data/products'
import { discountPercent } from '../../../lib/discountPercent'
import { formatPrice } from '../../../lib/formatPrice'
import { CATEGORY_LABELS } from '../../../types/product'
import { useCart } from '../../cart/useCart'
import { Countdown } from '../../deals/Countdown'
import { DealsCarousel } from '../../deals/DealsCarousel'
import { DEALS_END_AT } from '../../deals/dealsConfig'

const discounted = PRODUCTS.filter((product) => discountPercent(product.price, product.oldPrice) > 0).sort(
  (a, b) => discountPercent(b.price, b.oldPrice) - discountPercent(a.price, a.oldPrice),
)
const [topDeal, ...otherDeals] = discounted

export function Deals() {
  const { add } = useCart()

  if (!topDeal) return null
  const percent = discountPercent(topDeal.price, topDeal.oldPrice)

  return (
    <section id="ofertas" className="relative isolate overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative mb-10 text-center md:text-left">
          <ParallaxWord
            distance={-15}
            className="absolute -top-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[22vw] leading-none whitespace-nowrap text-bone/2 uppercase md:left-0 md:translate-x-0 md:text-[14vw]"
          >
            Ofertas
          </ParallaxWord>
          <Reveal>
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-red uppercase">
              Por tiempo limitado
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-none text-bone uppercase md:text-7xl">
              Ofertas
            </h2>
          </Reveal>
        </div>

        <Reveal className="mb-12">
          <article className="relative isolate grid items-center gap-8 overflow-hidden rounded-3xl border border-bone/10 bg-charcoal-600 p-6 shadow-[0_0_48px_-16px_rgba(179,38,30,0.5)] md:grid-cols-[1.1fr_1fr] md:p-10">
            <div
              aria-hidden="true"
              className="absolute -top-1/3 -right-1/4 -z-10 size-[28rem] rounded-full bg-red/20 blur-3xl"
            />

            <div className="text-center md:text-left">
              <p className="text-xs font-semibold tracking-[0.3em] text-bone/50 uppercase">
                Mayor descuento · {CATEGORY_LABELS[topDeal.category]}
              </p>

              <p
                aria-label={`${percent}% de descuento`}
                className="font-display text-[7rem] leading-none text-red drop-shadow-[0_0_24px_rgba(179,38,30,0.45)] sm:text-[9rem] lg:text-[11rem]"
              >
                <span aria-hidden="true">
                  -<AnimatedCounter value={percent} />%
                </span>
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-bone md:text-3xl">{topDeal.name}</h3>

              <div className="mt-3 flex items-baseline justify-center gap-3 md:justify-start">
                <span className="text-3xl font-bold text-bone">{formatPrice(topDeal.price)}</span>
                {topDeal.oldPrice && (
                  <span className="text-lg text-bone/40 line-through">{formatPrice(topDeal.oldPrice)}</span>
                )}
              </div>

              <div className="mt-6 flex justify-center md:justify-start">
                <Countdown target={DEALS_END_AT} />
              </div>

              <div className="mt-8">
                <MagneticButton
                  onClick={() => add(topDeal)}
                  className="rounded-full bg-red px-8 py-3.5 text-sm font-semibold tracking-wide text-bone uppercase shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-colors duration-300 hover:bg-red-600"
                >
                  Agregar al carrito
                </MagneticButton>
              </div>
            </div>

            <FallbackImage
              src={topDeal.image}
              fallbackSrc={topDeal.fallbackImage}
              alt={topDeal.name}
              loading="lazy"
              className="mx-auto w-full max-w-md drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
            />
          </article>
        </Reveal>

        {otherDeals.length > 0 && (
          <Reveal>
            <p className="mb-2 text-xs font-semibold tracking-[0.3em] text-bone/50 uppercase">
              Más ofertas · arrastra para ver
            </p>
            <DealsCarousel products={otherDeals} />
          </Reveal>
        )}
      </div>
    </section>
  )
}
