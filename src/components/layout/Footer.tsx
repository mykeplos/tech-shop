import { CONTACT_EMAIL, SOCIAL_LINKS, formatPhone } from '../../features/contact/contactInfo'
import { buildWhatsAppUrl } from '../../features/cart/whatsapp'
import { env } from '../../lib/env'
import { SocialIcon } from '../ui/SocialIcon'

type FooterLink = {
  label: string
  href: string
}

const SHOP_LINKS: FooterLink[] = [
  { label: 'Productos', href: '/#productos' },
  { label: 'Ofertas', href: '/#ofertas' },
  { label: 'Consejos', href: '/#consejos' },
  { label: 'Contacto', href: '/#contacto' },
]

const LINK_CLASS = 'text-bone/60 transition-colors duration-300 hover:text-red'

export function Footer() {
  const year = new Date().getFullYear()
  const phone = env.whatsappNumber

  return (
    <footer className="border-t border-bone/10 bg-charcoal-700">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <a href="/" className="font-display text-3xl tracking-wide text-bone uppercase">
            Tech <span className="text-red">Shop</span>
          </a>
          <p className="max-w-xs text-sm text-bone/50">
            Tecnología seleccionada, precios claros y asesoría real antes de comprar.
          </p>
          <ul className="flex gap-3">
            {SOCIAL_LINKS.map(({ network, label, href }) => (
              <li key={network}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-bone/15 text-bone/70 transition-[border-color,color,box-shadow] duration-300 hover:border-red hover:text-bone hover:shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]"
                >
                  <SocialIcon network={network} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Tienda">
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-bone/40 uppercase">Tienda</p>
          <ul className="flex flex-col gap-2 text-sm">
            {SHOP_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className={LINK_CLASS}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-bone/40 uppercase">Contacto</p>
          <ul className="flex flex-col gap-2 text-sm">
            {phone && (
              <li>
                <a
                  href={buildWhatsAppUrl(phone, '¡Hola!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  WhatsApp {formatPhone(phone)}
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-bone/40 sm:flex-row sm:justify-between">
          <p>© {year} Tech Shop. Todos los derechos reservados.</p>
          <p>Pagos seguros con Mercado Pago</p>
        </div>
      </div>
    </footer>
  )
}
